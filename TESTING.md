# ⚡️ Quick Guide: Testing Next.js with Bun

A concise cheat-sheet for testing Next.js apps using Bun's native test runner.

## 1. Setup

**Install Dependencies:**
```bash
bun add -d @types/bun @happy-dom/global-registrator @testing-library/react @testing-library/jest-dom bun-types
```

**Configuration Files:**

1.  **`bunfig.toml`**: Preloads setup files.
    ```toml
    [test]
    preload = ["./happydom.ts", "./testing-library.ts"]
    ```

2.  **`happydom.ts`**: Simulates browser environment.
    ```ts
    import { GlobalRegistrator } from "@happy-dom/global-registrator";
    GlobalRegistrator.register();
    ```

3.  **`testing-library.ts`**: Configures matchers & cleanup.
    ```ts
    import * as matchers from "@testing-library/jest-dom/matchers";
    import { cleanup } from "@testing-library/react";
    import { afterEach, expect } from "bun:test";

    expect.extend(matchers);
    afterEach(cleanup);
    ```

4.  **`matchers.d.ts`**: Fixes TypeScript types.
    ```ts
    import "bun:test";
    declare module "bun:test" {
      interface Matchers<T> extends import("@testing-library/jest-dom").TestingLibraryMatchers<typeof expect.stringContaining, T> {}
    }
    ```

## 2. Writing Tests

Create a file like `src/components/Button.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "bun:test";
import Button from "./Button";

describe("Button", () => {
  it("renders correctly", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button")).toHaveTextContent("Click me");
  });
});
```

## 3. Running Tests

- **Run all tests:** `bun test`
- **Watch mode:** `bun test --watch`
- **Filter tests:** `bun test Button`

## Why this stack?
- **Fast**: No Jest overhead.
- **Simple**: Uses native `bun:test`.
- **Compatible**: Uses standard React Testing Library patterns.
