/**
 * PM2 Ecosystem Config — Pulse Operating System
 *
 * Start:    pm2 start ecosystem.config.cjs
 * Stop:     pm2 stop all
 * Logs:     pm2 logs
 * Monitor:  pm2 monit
 * Save:     pm2 save
 */
module.exports = {
  apps: [
    {
      name: 'pulse-conscious',
      script: 'scripts/auto-pulse-cycle.js',
      args: '--interval 10',
      interpreter: 'node',
      cwd: __dirname,
      max_memory_restart: '500M',
      exp_backoff_restart_delay: 10000,
      max_restarts: 50,
      autorestart: true,
      watch: false,
    },
  ],
};
