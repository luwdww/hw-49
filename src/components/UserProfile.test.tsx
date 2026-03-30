import { render, screen, waitFor } from "@testing-library/react";
import UserProfile from "./UserProfile";
import { vi, describe, test, expect, afterEach } from "vitest";

describe("UserProfile", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("shows loading initially", () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ name: "John", email: "john@test.com" }))
    );

    render(<UserProfile />);

    expect(screen.getByTestId("loading")).toBeInTheDocument();
  });

  test("renders user data on success", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          name: "John Doe",
          email: "john@test.com",
        }),
        { status: 200 }
      )
    );

    render(<UserProfile />);

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });
  });

  test("shows error on failed request", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, { status: 500 })
    );

    render(<UserProfile />);

    await waitFor(() => {
      expect(screen.getByTestId("error")).toBeInTheDocument();
    });
  });
});