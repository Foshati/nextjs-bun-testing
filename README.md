# Next.js + Bun Testing Starter

This project demonstrates how to set up and run **blazing fast tests** for a Next.js application using [Bun's native test runner](https://bun.sh/docs/test/test-runner), **Happy DOM**, and **React Testing Library**.

It serves as a reference for configuring a modern, lightweight testing environment without the overhead of Jest or Vitest.

## 🚀 Features

- **Next.js 16+** (App Router)
- **Bun** as the package manager and runtime.
- **Bun Test**: Native, high-performance test runner.
- **Happy DOM**: A lightweight JavaScript implementation of the DOM, much faster than JSDOM.
- **React Testing Library**: For testing React components in a way that resembles how users use your app.
- **TypeScript**: Fully typed environment.

## 🛠️ Getting Started

### Prerequisites

Ensure you have [Bun](https://bun.sh/) installed on your machine.

```bash
curl -fsSL https://bun.sh/install | bash
```

### Installation

Install the dependencies:

```bash
bun install
```

### Running the Development Server

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🧪 Testing Guide

This project is configured to run tests using `bun test`.

### Running Tests

To run all tests:

```bash
bun test
```

To run tests in watch mode (re-runs on file save):

```bash
bun test --watch
```

### How It Works

We avoid installing heavy test runners like Jest. Instead, we use Bun's built-in capabilities. Here is the breakdown of the configuration:

#### 1. Configuration (`bunfig.toml`)
This file tells Bun what to load before running tests. We preload our setup files here.

```toml
[test]
preload = ["./happydom.ts", "./testing-library.ts"]
```

#### 2. Browser Environment (`happydom.ts`)
Since Bun is a server-side runtime, it doesn't have a `window` or `document`. We use `happy-dom` to simulate a browser environment so React components can render.

```typescript
import { GlobalRegistrator } from "@happy-dom/global-registrator";
GlobalRegistrator.register();
```

#### 3. Test Setup (`testing-library.ts`)
This file connects **React Testing Library** with **Bun Test**.
- It extends Bun's `expect` with DOM-specific matchers (like `toBeInTheDocument` or `toHaveTextContent`) from `@testing-library/jest-dom`.
- It automatically cleans up the DOM after each test.

#### 4. TypeScript Support (`matchers.d.ts`)
A declaration file to ensure TypeScript recognizes the extra matchers added to `expect`.

### Writing a Test

Create a file ending in `.test.tsx` (e.g., `src/tests/MyComponent.test.tsx`).

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "bun:test";
import MyComponent from "@/components/MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    
    const element = screen.getByText("Hello World");
    expect(element).toBeInTheDocument();
  });
});
```

## 📂 Project Structure

```
├── bunfig.toml          # Bun configuration (test preload)
├── happydom.ts          # Browser simulation setup
├── testing-library.ts   # Jest-DOM matchers and cleanup setup
├── matchers.d.ts        # TypeScript definitions for matchers
├── src/
│   ├── app/             # Next.js App Router
│   └── tests/           # Test files
└── package.json
```

## 📚 Learn More

- [Bun Test Documentation](https://bun.sh/docs/test/test-runner)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Happy DOM](https://github.com/capricorn86/happy-dom)
