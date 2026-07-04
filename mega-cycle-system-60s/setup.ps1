<#
.SYNOPSIS
  Mega Cycle System - Windows autonomous installer.

.DESCRIPTION
  Verifies dependencies (Node.js, Python, Claude Code), copies files into
  your project, registers scheduled tasks, and runs a self-test. No
  personal info, no API keys. Buyer provides their own ANTHROPIC_API_KEY
  via .env after install completes.

.PARAMETER ProjectRoot
  Absolute path to YOUR project directory. The system will install into
  <ProjectRoot>/.claude/commands and <ProjectRoot>/memory.

.EXAMPLE
  .\setup.ps1 -ProjectRoot "C:\path\to\my-project"
#>

[CmdletBinding()]
param(
  [Parameter(Mandatory=$true, HelpMessage="Absolute path to your project directory")]
  [string]$ProjectRoot,
  [switch]$SkipScheduledTasks,
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host ""
Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host "  Mega Cycle System - Windows Installer" -ForegroundColor Cyan
Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host ""

if (-not (Test-Path $ProjectRoot)) {
  Write-Host "[X] Project root does not exist: $ProjectRoot" -ForegroundColor Red
  exit 1
}
Write-Host "-> Target project: $ProjectRoot" -ForegroundColor Gray

# -- Step 1: Dependency check -------------------------------------------
Write-Host ""
Write-Host "[1/5] Checking dependencies..." -ForegroundColor Yellow

$deps = @{
  'node'   = @{ Required = $true;  Hint = 'Install from https://nodejs.org (v18+)' }
  'python' = @{ Required = $false; Hint = 'Optional. For embed/Chroma. Install from https://python.org (3.10+)' }
  'git'    = @{ Required = $false; Hint = 'Optional. Recommended for commit history.' }
}

$missing = @()
foreach ($cmd in $deps.Keys) {
  $found = Get-Command $cmd -ErrorAction SilentlyContinue
  if ($found) {
    $ver = try { (& $cmd --version 2>&1) -join ' ' } catch { '?' }
    Write-Host "  [OK] $cmd : $ver" -ForegroundColor Green
  } else {
    if ($deps[$cmd].Required) {
      $missing += $cmd
      Write-Host "  [X] $cmd : MISSING (required) - $($deps[$cmd].Hint)" -ForegroundColor Red
    } else {
      Write-Host "  [-] $cmd : not found (optional) - $($deps[$cmd].Hint)" -ForegroundColor DarkYellow
    }
  }
}

# Check Claude Code
$claudeFound = Get-Command claude -ErrorAction SilentlyContinue
if ($claudeFound) {
  Write-Host "  [OK] claude (Claude Code CLI) detected" -ForegroundColor Green
} else {
  Write-Host "  [-] claude (Claude Code CLI) not on PATH" -ForegroundColor DarkYellow
  Write-Host "    -> Install: https://docs.claude.com/en/docs/agents-and-tools/claude-code/overview" -ForegroundColor Gray
  Write-Host "    -> Or use the Claude Agent SDK directly" -ForegroundColor Gray
}

if ($missing.Count -gt 0) {
  Write-Host ""
  Write-Host "[X] Required dependencies missing. Install + re-run setup." -ForegroundColor Red
  exit 1
}

# -- Step 2: Copy files -------------------------------------------------
Write-Host ""
Write-Host "[2/5] Copying skills + memories to project..." -ForegroundColor Yellow

$copyMap = @(
  @{ From = ".claude\commands"; To = "$ProjectRoot\.claude\commands" }
  @{ From = "memory"          ; To = "$ProjectRoot\memory" }
  @{ From = "scripts"         ; To = "$ProjectRoot\scripts" }
  @{ From = "config.json"     ; To = "$ProjectRoot\mega-cycle.config.json" }
)

foreach ($pair in $copyMap) {
  $src = Join-Path $here $pair.From
  $dst = $pair.To
  if ($DryRun) {
    Write-Host "  [DRY] Would copy: $src -> $dst" -ForegroundColor Gray
    continue
  }
  if (Test-Path -PathType Container $src) {
    # Pre-create destination dir; Copy-Item -Path src\* needs dst to exist
    if (-not (Test-Path $dst)) { New-Item -ItemType Directory -Path $dst -Force | Out-Null }
    Copy-Item -Path "$src\*" -Destination $dst -Recurse -Force
  } else {
    $dstParent = Split-Path -Parent $dst
    if (-not (Test-Path $dstParent)) { New-Item -ItemType Directory -Path $dstParent -Force | Out-Null }
    Copy-Item -Path $src -Destination $dst -Force
  }
  Write-Host "  [OK] $($pair.From) -> $dst" -ForegroundColor Green
}

# -- Step 3: .env template ----------------------------------------------
Write-Host ""
Write-Host "[3/5] Creating .env.template (you fill in)..." -ForegroundColor Yellow

$envPath = "$ProjectRoot\.env.template"
$envContent = @"
# Mega Cycle System - environment variables template
# Copy this file to .env and fill in YOUR own values.

# Required for Claude Code / Anthropic API calls
ANTHROPIC_API_KEY=

# Optional - DeepSeek for tier-2 cheap reasoning
DEEPSEEK_API_KEY=

# Optional - Ollama local model endpoint (if running)
# OLLAMA_BASE_URL=http://localhost:11434

# Optional - ChromaDB for vector storage (if running)
# CHROMA_BASE_URL=http://localhost:8000

# Operator name (used in to-operator.md and recap messages)
OPERATOR_NAME=Operator

# Project-specific config goes below - examples:
# GMAIL_USER=
# GMAIL_APP_PASSWORD=
"@

if (-not $DryRun) {
  Set-Content -Path $envPath -Value $envContent -Encoding UTF8
  Write-Host "  [OK] $envPath created (placeholders only - fill in before first run)" -ForegroundColor Green
} else {
  Write-Host "  [DRY] Would create $envPath" -ForegroundColor Gray
}

# -- Step 4: Register scheduled tasks -----------------------------------
if (-not $SkipScheduledTasks) {
  Write-Host ""
  Write-Host "[4/5] Registering daily maintenance tasks..." -ForegroundColor Yellow

  $tasks = @(
    @{ Name='MegaCycleDripHealth'; Args='scripts\drip-health-monitor.cjs'; Trigger='Every30Min' }
  )

  $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries

  foreach ($t in $tasks) {
    $a = New-ScheduledTaskAction -Execute "node" -Argument $t.Args -WorkingDirectory $ProjectRoot
    if ($t.Trigger -eq 'Every30Min') {
      $tr = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(2) `
        -RepetitionInterval (New-TimeSpan -Minutes 30) `
        -RepetitionDuration (New-TimeSpan -Days 365)
    } else {
      $tr = New-ScheduledTaskTrigger -Daily -At "7:00am"
    }
    if ($DryRun) {
      Write-Host "  [DRY] Would register: $($t.Name)" -ForegroundColor Gray
    } else {
      Register-ScheduledTask -TaskName $t.Name -Action $a -Trigger $tr -Settings $settings -Force | Out-Null
      Write-Host "  [OK] Registered: $($t.Name)" -ForegroundColor Green
    }
  }
}

# -- Step 5: Self-test --------------------------------------------------
Write-Host ""
Write-Host "[5/5] Self-test..." -ForegroundColor Yellow

$checks = @(
  @{ Path = "$ProjectRoot\.claude\commands\mega-cycle.md";  Label = "/mega-cycle skill" }
  @{ Path = "$ProjectRoot\.claude\commands\depth-check.md"; Label = "/depth-check skill" }
  @{ Path = "$ProjectRoot\.claude\commands\evolve.md";      Label = "/evolve skill" }
  @{ Path = "$ProjectRoot\.claude\commands\schedule-task.md"; Label = "/schedule-task skill" }
  @{ Path = "$ProjectRoot\memory\feedback_wakeup_cadence.md"; Label = "wakeup cadence memory" }
  @{ Path = "$ProjectRoot\memory\feedback_silent_skip_pattern.md"; Label = "silent-skip memory" }
  @{ Path = "$ProjectRoot\memory\feedback_self_evolve_every_cycle.md"; Label = "self-evolve memory" }
  @{ Path = "$ProjectRoot\mega-cycle.config.json"; Label = "config.json" }
  @{ Path = "$ProjectRoot\.env.template"; Label = ".env template" }
)
$failed = 0
foreach ($c in $checks) {
  if (Test-Path $c.Path) {
    Write-Host "  [OK] $($c.Label)" -ForegroundColor Green
  } else {
    Write-Host "  [X] $($c.Label) MISSING" -ForegroundColor Red
    $failed++
  }
}

Write-Host ""
if ($failed -eq 0) {
  Write-Host "=======================================================" -ForegroundColor Green
  Write-Host "  [OK] INSTALL COMPLETE" -ForegroundColor Green
  Write-Host "=======================================================" -ForegroundColor Green
  Write-Host ""
  Write-Host "Next steps:" -ForegroundColor Cyan
  Write-Host "  1. cd $ProjectRoot" -ForegroundColor Gray
  Write-Host "  2. cp .env.template .env  (then fill in keys)" -ForegroundColor Gray
  Write-Host "  3. Edit mega-cycle.config.json for your domains/cadence" -ForegroundColor Gray
  Write-Host "  4. Add the 6 feedback memories to your MEMORY.md index" -ForegroundColor Gray
  Write-Host "  5. Open Claude Code in this project and run: /mega-cycle" -ForegroundColor Gray
  Write-Host ""
} else {
  Write-Host "[X] Install incomplete - $failed file(s) missing. Re-run setup." -ForegroundColor Red
  exit 1
}
