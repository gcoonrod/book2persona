import { describe, expect, it } from "vitest";
import { loadConfig } from "./config";

describe("loadConfig", () => {
  it("applies defaults when env is empty", () => {
    const config = loadConfig({});
    expect(config.NODE_ENV).toBe("development");
    expect(config.LOG_LEVEL).toBe("info");
  });

  it("reads provided values", () => {
    const config = loadConfig({ NODE_ENV: "production", LOG_LEVEL: "warn" });
    expect(config.NODE_ENV).toBe("production");
    expect(config.LOG_LEVEL).toBe("warn");
  });

  it("throws a descriptive error on invalid values", () => {
    expect(() => loadConfig({ LOG_LEVEL: "loud" })).toThrow(/Invalid configuration/);
  });
});
