import { describe, it, expect, beforeEach } from "vitest";
import { normalizeUrl, getSavedServerUrl, saveServerUrl, DEFAULT_API_URL } from "../src/api.js";

describe("Server URL storage logic", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns default URL when storage is empty", () => {
    expect(getSavedServerUrl()).toBe(DEFAULT_API_URL);
  });

  it("trims whitespace and trailing slashes", () => {
    expect(normalizeUrl("  http://localhost:8000///  ")).toBe("http://localhost:8000");
  });

  it("saves and reads custom server URL in localStorage", () => {
    saveServerUrl("http://localhost:9000");
    expect(getSavedServerUrl()).toBe("http://localhost:9000");
  });
});