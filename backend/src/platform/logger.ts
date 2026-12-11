type Level = "info" | "error";

function write(level: Level, message: string, detail?: unknown) {
  if (process.env.NODE_ENV === "test") return;
  const line = `[${level}] ${message}`;
  if (level === "error") {
    process.stderr.write(detail ? `${line} ${String(detail)}\n` : `${line}\n`);
    return;
  }
  process.stdout.write(`${line}\n`);
}

export const logger = {
  info: (message: string) => write("info", message),
  error: (message: string, detail?: unknown) => write("error", message, detail),
};
