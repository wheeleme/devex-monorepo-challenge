# DevEx Take-Home Challenge: The Phantom Dependency Fixer

### Scenario
Our primary web application is failing to build in a clean CI environment. This failure only occurs when we isolate the build to the web package (`pnpm --filter=web build`), but works when we run a full install from the monorepo root. This points to a Phantom Dependency issue.

### Your Goal:
1. **Diagnose the Root Cause**: Identify which dependency is missing from which sub-package.
2. **Fix the Build**: Modify the necessary `package.json` file(s) to properly declare the missing dependency.
3. **Harden the Configuration**: Suggest and implement the most critical change in the root `pnpm-workspace.yaml` or a relevant `tsconfig.json` to prevent this exact type of error from ever happening again.
4. **Document the Fix**: Write a brief summary explaining the problem and the purpose of your hardening change.

## Evaluation Criteria
- Clarity of documentation.
- Correctness of the dependency fix.
- Effectiveness of the proposed configuration changes.
- Overall understanding of monorepo management and dependency handling.

Good luck!