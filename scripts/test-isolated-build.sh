#!/bin/bash

# This script tests the build process of the web package in isolation.
# It installs dependencies for the web package only and then attempts to build it.

set -e

# Navigate to the monorepo root
cd "$(dirname "$0")/.."

# Install dependencies for the web package only
pnpm install --filter=web

# Build the web package
pnpm build --filter=web

echo "Isolated build for the web package completed successfully."