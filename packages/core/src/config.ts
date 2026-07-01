import { z } from "zod";

/**
 * Environment schema for book2persona.
 *
 * Intentionally minimal for the groundwork phase: only generic runtime
 * settings. Model / provider configuration (LangChain + LiteLLM) is added here
 * once that integration lands, post-prototype.
 */
export const configSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error", "silent"]).default("info"),
});

export type Config = z.infer<typeof configSchema>;

/**
 * Load and validate configuration from an environment-like record.
 *
 * Fails fast: throws a descriptive error when validation fails, so
 * misconfiguration surfaces at startup rather than deep inside a pipeline run.
 *
 * @param env - source of raw values; defaults to `process.env`.
 */
export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const result = configSchema.safeParse(env);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid configuration:\n${issues}`);
  }
  return result.data;
}
