# Agent Swarm Design Guide

How to design multi-agent systems where specialized agents collaborate on complex tasks. This is the architecture behind running dozens of automated workflows from a single project.

---

## What's an Agent Swarm?

A single Claude Code session handles one conversation. An agent swarm is multiple specialized agents -- each with a defined role, specific skills, and clear handoff protocols -- working together on a larger system.

Think of it like a company org chart. You don't have one person do everything. You have specialists who hand work to each other based on expertise.

---

## Architecture Patterns

### Pattern 1: Hub and Spoke

One coordinator agent delegates to specialists.

```
                  [Coordinator]
                 /    |    \     \
          [Agent A] [Agent B] [Agent C] [Agent D]
          Research   Code      Review     Deploy
```

**When to use:** You have a clear workflow with distinct phases.

**Example:** Content pipeline
- Coordinator receives "write a blog post about X"
- Research agent gathers data, competitive analysis
- Writer agent creates the draft
- Editor agent reviews and polishes
- Publisher agent formats and deploys

### Pattern 2: Pipeline

Agents pass work sequentially, each adding value.

```
[Scraper] --> [Analyzer] --> [Writer] --> [Publisher]
```

**When to use:** Linear processes where each step depends on the previous.

**Example:** Lead generation
- Scraper agent finds businesses matching criteria
- Enricher agent adds contact info, social profiles
- Scorer agent ranks leads by fit
- Outreach agent sends personalized emails

### Pattern 3: Pool

Multiple agents of the same type work in parallel on a shared queue.

```
        [Task Queue]
       /    |    \
  [Worker] [Worker] [Worker]
```

**When to use:** High-volume tasks that are independent of each other.

**Example:** Mockup generation
- Queue contains 500 businesses needing website mockups
- 5 generator agents work the queue in parallel
- Each generates one mockup, marks it complete, picks up the next

### Pattern 4: Hierarchy

Agents organized in a command chain with escalation paths.

```
[Commander]
    |
[Team Lead A]        [Team Lead B]
   / \                    / \
[Ops 1] [Ops 2]    [Ops 3] [Ops 4]
```

**When to use:** Complex domains requiring oversight and quality control.

**Example:** Code review system
- Commander receives PR for review
- Routes to language-specific team lead (TypeScript, Python, etc.)
- Team lead delegates to specialist reviewers (security, performance, style)
- Results aggregate back up through the chain

---

## Defining an Agent

Each agent needs four things:

### 1. Role Definition (agent.md)

```markdown
# Agent: Lead Scorer

## Role
Score incoming leads 1-100 based on fit, intent, and accessibility.

## Input
- Lead record from CRM (JSON)
- Scoring rubric (loaded from scoring-rules.json)

## Output
- Score (1-100)
- Reasoning (2-3 sentences)
- Recommended action: hot / warm / cold / disqualify

## Rules
- Never score above 80 without verified email AND phone
- Auto-disqualify if business is closed (check hours)
- Flag duplicates -- don't re-score existing leads

## Handoff
- Score > 70: hand to Outreach Agent
- Score 40-70: add to nurture queue
- Score < 40: archive with reason
```

### 2. Skill Set

What tools and knowledge does this agent need?

```yaml
skills:
  - crm-access        # Read/write lead database
  - web-search         # Look up business info
  - email-validation   # Verify email addresses
  - industry-knowledge # Understand business verticals
```

### 3. Memory Scope

Does this agent get its own memory, or share with the swarm?

- **Private memory:** Agent tracks its own performance and learnings
- **Shared memory:** All agents read/write to a common state
- **Hybrid:** Private working memory, shared state for handoffs

```
memory/
  shared/
    state.json          # Swarm-wide state
    task-queue.json     # Shared work queue
  agents/
    lead-scorer/
      learnings.md      # Agent-specific patterns
      stats.json        # Agent-specific metrics
```

### 4. Handoff Protocol

How does this agent pass work to others?

```json
{
  "handoff": {
    "trigger": "score > 70",
    "target": "outreach-agent",
    "payload": {
      "lead_id": "string",
      "score": "number",
      "reasoning": "string",
      "recommended_action": "string"
    },
    "method": "queue"
  }
}
```

---

## Implementation: Task Queue

The simplest coordination mechanism is a shared JSON task queue.

### queue.json

```json
{
  "pending": [
    {
      "id": "task-001",
      "type": "score-lead",
      "payload": { "lead_id": "L-123" },
      "created": "2025-01-01T10:00:00Z",
      "priority": 1
    }
  ],
  "in_progress": [],
  "completed": [],
  "failed": []
}
```

### Agent picks up work:

```javascript
// task-executor.js pattern
const queue = JSON.parse(fs.readFileSync('memory/shared/queue.json'));

// Grab highest-priority pending task for this agent type
const task = queue.pending
  .filter(t => t.type === AGENT_TYPE)
  .sort((a, b) => a.priority - b.priority)[0];

if (!task) {
  console.log('No pending tasks. Idling.');
  process.exit(0);
}

// Move to in_progress
queue.pending = queue.pending.filter(t => t.id !== task.id);
task.started = new Date().toISOString();
task.agent = AGENT_ID;
queue.in_progress.push(task);
fs.writeFileSync('memory/shared/queue.json', JSON.stringify(queue, null, 2));

// Execute task...
```

---

## Swarm Configuration Template

### swarm-config.json

```json
{
  "name": "Lead Generation Swarm",
  "agents": [
    {
      "id": "scraper",
      "role": "Find businesses matching criteria",
      "schedule": "0 9 * * 1-5",
      "max_concurrent": 1,
      "memory": "private"
    },
    {
      "id": "enricher",
      "role": "Add contact info and social profiles",
      "schedule": "0 10 * * 1-5",
      "max_concurrent": 3,
      "memory": "private",
      "depends_on": ["scraper"]
    },
    {
      "id": "scorer",
      "role": "Score leads 1-100",
      "schedule": "0 11 * * 1-5",
      "max_concurrent": 2,
      "memory": "shared",
      "depends_on": ["enricher"]
    },
    {
      "id": "outreach",
      "role": "Send personalized emails",
      "schedule": "0 14 * * 1-5",
      "max_concurrent": 1,
      "memory": "shared",
      "depends_on": ["scorer"],
      "daily_cap": 25
    }
  ],
  "shared_state": "memory/shared/state.json",
  "task_queue": "memory/shared/queue.json",
  "escalation": {
    "on_failure": "log and continue",
    "on_repeated_failure": "alert creator",
    "max_retries": 3
  }
}
```

---

## Real-World Swarm Examples

### Content Pipeline Swarm

```
Scraper (weekly) --> Analyzer --> Script Writer --> Publisher
     |                                    |
     v                                    v
[scraped-data.json]              [content-queue.json]
```

- Scraper: Monitors competitors, collects content gaps
- Analyzer: Identifies opportunities, scores by potential
- Script Writer: Creates blog posts, social content, email copy
- Publisher: Formats and deploys to platforms

### Customer Support Swarm

```
Triage --> [Router] --> Technical Agent
                   --> Billing Agent
                   --> General Agent
                   --> Escalation (human)
```

- Triage: Classifies incoming messages by type and urgency
- Router: Sends to the right specialist
- Specialists: Handle domain-specific issues
- Escalation: Flags issues that need human judgment

### Sales Operations Swarm

```
Lead Gen --> Enrichment --> Scoring --> Outreach --> Follow-up --> CRM Update
```

- Each agent is scheduled independently
- Shared CRM database as the source of truth
- Daily caps on outreach to maintain deliverability
- Weekly audit agent reviews the entire pipeline

---

## Anti-Patterns

### Don't: Build agents that are too small
An agent that does one API call isn't an agent -- it's a function. Agents should own a meaningful chunk of work.

### Don't: Share everything
If every agent reads every other agent's memory, you get noise. Scope memory to what each agent actually needs.

### Don't: Skip the handoff protocol
"Agent B will figure out what Agent A meant" is how you get corrupted data. Define explicit payload schemas for every handoff.

### Don't: Run without monitoring
A swarm that fails silently is worse than no swarm. Every agent logs. Every failure is visible. Add a watchdog agent that monitors the others.

### Don't: Scale before it works
Get the pipeline working with one instance of each agent. Add parallelism only when the single-agent version is reliable.
