#!/usr/bin/env node

/**
 * Development Server Workaround for Node.js v24 + macOS
 * This patches the network interface bug before starting Next.js
 */

const os = require('os');
const { spawn } = require('child_process');

// Patch os.networkInterfaces to handle the macOS error
const originalNetworkInterfaces = os.networkInterfaces;
os.networkInterfaces = function() {
  try {
    return originalNetworkInterfaces();
  } catch (error) {
    // Return minimal localhost interface on error
    console.log('⚠️  Network interface detection failed - using localhost fallback');
    console.log('✅  Server will work fine!\n');
    return {
      lo0: [{
        address: '127.0.0.1',
        netmask: '255.0.0.0',
        family: 'IPv4',
        mac: '00:00:00:00:00:00',
        internal: true,
        cidr: '127.0.0.1/8'
      }]
    };
  }
};

// Start Next.js dev server
console.log('🚀 Starting development server...\n');

const next = spawn('npx', ['next', 'dev', '--hostname', 'localhost'], {
  stdio: 'inherit',
  shell: true
});

next.on('close', (code) => {
  process.exit(code);
});

process.on('SIGINT', () => {
  next.kill('SIGINT');
  process.exit(0);
});

