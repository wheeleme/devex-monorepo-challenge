# Monorepo Challenge

Welcome to the Monorepo Challenge! This project is designed to test your understading when working with a monorepo structure using pnpm, TypeScript, and Next.js. Below you will find an overview of the project, its structure, and instructions for setup and usage.

## Project Structure

The monorepo consists of the following key components:

- **Root Directory**: Contains configuration files for the entire monorepo.
  - `.npmrc`: npm configuration settings.
  - `package.json`: Root configuration file listing dependencies and scripts.
  - `pnpm-lock.yaml`: Locks the versions of dependencies for consistent installs.
  - `pnpm-workspace.yaml`: Defines the workspace structure for pnpm.
  - `tsconfig.json`: TypeScript configuration for the root.

- **Packages**: Contains individual packages that make up the application.
  - **ui**: A package that exports a simple React Button component.
    - `src/Button.tsx`: The Button component implementation.
    - `src/index.ts`: Exports the Button component.
    - `package.json`: Configuration file for the ui package.
    - `tsconfig.json`: TypeScript configuration for the ui package.
  
  - **app**: A Next.js application that consumes the ui package.
    - `src/pages/index.tsx`: Main entry point for the app's pages.
    - `src/components/Hero.tsx`: A Hero component for the application.
    - `package.json`: Configuration file for the app package.
    - `next.config.js`: Next.js configuration for the app package.
    - `tsconfig.json`: TypeScript configuration for the app package.

- **Web**: The main Vercel project that uses the app package.
  - `src/app/page.tsx`: Main entry point for the web application.
  - `package.json`: Configuration file for the web package.
  - `next.config.js`: Next.js configuration for the web package.
  - `tsconfig.json`: TypeScript configuration for the web package.

- **Scripts**: Contains utility scripts for testing and building.
  - `test-isolated-build.sh`: Shell script for testing the build process in an isolated environment.

- **CHALLENGE.md**: Details of the DevEx take-home challenge.

## Setup Instructions

1. **Clone the Repository**: Clone this repository to your local machine.
   
   ```bash
   git clone <repository-url>
   cd devex-monorepo-challenge
   ```

2. **Install Dependencies**: Use pnpm to install the dependencies for the entire monorepo.

   ```bash
   pnpm install
   ```

3. **Run the Application**: Navigate to the web package and start the development server.

   ```bash
   cd web
   pnpm dev
   ```

4. **Build the Application**: To build the application for production, run:

   ```bash
   pnpm build
   ```