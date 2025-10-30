/**
 * Network Interface Patch for Node.js v24 + macOS
 * This file is preloaded before Next.js starts
 */

const os = require('os');
const Module = require('module');

// Store original
const originalNetworkInterfaces = os.networkInterfaces;

// Patch the function globally
os.networkInterfaces = function() {
  try {
    return originalNetworkInterfaces();
  } catch (error) {
    // Silently return localhost on error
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

// Patch it in the Module cache as well
const originalRequire = Module.prototype.require;
Module.prototype.require = function(id) {
  const module = originalRequire.apply(this, arguments);
  if (id === 'os' || id === 'node:os') {
    module.networkInterfaces = os.networkInterfaces;
  }
  return module;
};

