import { render } from "@testing-library/react";
import { describe, it, expect } from "bun:test";
import MyButton from "@/app/components/MyButton";

describe("MyButton Component", () => {
  it("renders button with default label", () => {
    const { getByRole } = render(<MyButton />);
    const button = getByRole("button");

    expect(button).toHaveTextContent("Click Me");
    expect(button).toHaveAttribute("type", "button");
  });

  it("renders button with custom label", () => {
    const { getByRole } = render(<MyButton label="Save" />);
    expect(getByRole("button")).toHaveTextContent("Save");
  });
});
