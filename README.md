# DevEx Optimization Challenge

## Overview

You're the new **Developer Experience Lead** for our engineering team. The current Next.js app works fine, but developers are experiencing productivity issues that are slowing down feature delivery.

## The Situation

Our Next.js application is functional but has optimization opportunities:

- **🐌 Build Performance**: Builds are slower than they could be
- **� Dependencies**: Some inefficient dependency choices
- **🧪 Test Experience**: Tests work but could be faster/better organized  
- **�️ Development Workflow**: Missing some modern developer tooling
- **� Project Structure**: Could be better organized for team productivity

## Your Mission

**Analyze this working codebase and propose improvements for developer velocity.**

Focus on your thought process and prioritization - you don't need to implement everything.

## Quick Start

### Prerequisites
- Node.js 18+

### Setup (should work smoothly!)

1. **Clone and Install**
   ```bash
   git clone <this-repo>
   cd devex-optimization-challenge
   npm install
   ```

2. **Start Development**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

3. **Run Tests**
   ```bash
   npm test
   ```

4. **Build the App**
   ```bash
   npm run build
   ```
   Time the build and note any issues

## Your Task

Spend **1-2 hours** analyzing this codebase and create a plan to improve developer experience.

### What to Analyze

1. **Build Performance** (20 min)
   - How long does the build take?
   - What could be optimized?
   - Are there unnecessary dependencies?

2. **Developer Experience** (20 min)  
   - How's the development server performance?
   - What tooling is missing that would help productivity?
   - How could the project structure be improved?

3. **Test Strategy** (15 min)
   - How fast/reliable are the tests?
   - What would make testing better for developers?

4. **Prioritization & Planning** (30 min)
   - Pick your **top 3 optimization opportunities**
   - For the #1 priority: detailed implementation plan
   - Business case: Why should leadership invest in these improvements?

### Deliverable

Create a markdown document with:

**Problem Analysis:**
- What specific issues did you find?
- What would frustrate developers daily?

**Top 3 Priorities:**
- Which problems to tackle first and why
- Expected impact on developer velocity

**Detailed Plan** (for #1 priority):
- Technical approach
- Implementation steps  
- Success metrics (how to measure improvement)

**Executive Pitch:**
- 2-3 sentences selling this to engineering leadership
- Business value of improved developer experience

## Project Structure

This is a simple Next.js monorepo with optimization opportunities:

```
├── apps/
│   └── main-app/          # Next.js application  
├── packages/
│   └── shared/            # Shared utilities
└── README.md             # This file
```

## Key Files to Review

- `apps/main-app/next.config.js` - Build configuration
- `apps/main-app/package.json` - Dependencies and scripts  
- `apps/main-app/__tests__/` - Test setup
- `turbo.json` - Monorepo task configuration

## What You Might Notice

The app has intentional optimization opportunities:
- Build performance could be better (webpack vs. Turbo)
- Heavy/duplicate dependencies (moment + date-fns, lodash inefficiency)
- Missing development tooling (linting, formatting, etc.)
- Components with performance issues (heavy rendering)
- Test setup could be improved
- TypeScript configuration could be optimized

**Note**: The app works but is intentionally slow in several areas - your job is to identify and fix the performance bottlenecks!

## Questions?

Reach out if you need any clarification. Focus on your analysis and recommendations!

---

**Good luck! 🚀**