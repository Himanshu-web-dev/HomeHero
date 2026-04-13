#!/bin/bash

# ============================================
# Setup Script for HomeHero Backend
# ============================================

echo "🚀 HomeHero Backend Setup"
echo "========================"

# Check Node.js
echo "✓ Checking Node.js..."
node_version=$(node --version)
echo "  Node.js version: $node_version"

# Check npm
echo "✓ Checking npm..."
npm_version=$(npm --version)
echo "  npm version: $npm_version"

# Install dependencies
echo "✓ Installing dependencies..."
npm install

# Create logs directory
echo "✓ Creating logs directory..."
mkdir -p logs

# Create uploads directory
echo "✓ Creating uploads directory..."
mkdir -p uploads

# Copy .env.example to .env if it doesn't exist
if [ ! -f .env ]; then
  echo "✓ Creating .env file..."
  cp .env.example .env
  echo "  ⚠️  Please update .env with your configuration"
else
  echo "✓ .env file already exists"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Update .env with your configuration"
echo "2. Ensure MongoDB is running"
echo "3. Run: npm run dev"
echo ""
echo "📖 Documentation: README.md"
