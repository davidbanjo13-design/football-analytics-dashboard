#!/bin/bash

# Start Development Server
# This script helps avoid the macOS network interface error

echo "🚀 Starting Match & Player Analytics Dashboard..."
echo ""

cd "/Users/david/Desktop/match & Player Analytics Dashboard"

# Set hostname to avoid network interface detection issues
export HOSTNAME=localhost

# Start the dev server
npm run dev

# If you see an error about "uv_interface_addresses", 
# you can ignore it - the server will still work!

