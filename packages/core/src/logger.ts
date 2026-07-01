export type LogLevel = "debug" | "info" | "warn" | "error" | "silent";

const LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  silent: 100,
};

export interface Logger {
  debug(msg: string, meta?: Record<string, unknown>): void;
  info(msg: string, meta?: Record<string, unknown>): void;
  warn(msg: string, meta?: Record<string, unknown>): void;
  error(msg: string, meta?: Record<string, unknown>): void;
}

/**
 * Create a minimal structured logger that emits single-line JSON to stderr.
 *
 * Messages below `level` are dropped. JSON keeps output machine-parseable for
 * later aggregation; swap the sink/format here if a prettier dev format is wanted.
 */
export function createLogger(level: LogLevel = "info"): Logger {
  const threshold = LEVEL_PRIORITY[level];

  const emit =
    (lvl: Exclude<LogLevel, "silent">) =>
    (msg: string, meta?: Record<string, unknown>): void => {
      if (LEVEL_PRIORITY[lvl] < threshold) return;
      const line = JSON.stringify({ time: new Date().toISOString(), level: lvl, msg, ...meta });
      process.stderr.write(`${line}\n`);
    };

  return {
    debug: emit("debug"),
    info: emit("info"),
    warn: emit("warn"),
    error: emit("error"),
  };
}
