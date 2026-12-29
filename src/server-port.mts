/** Parse the HTTP port before creating the database pool. */
export function parseListenPort(value: string | undefined): number {
  if (value === undefined) return 3000;
  if (!/^\d+$/.test(value)) {
    throw new Error("PORT must be a decimal integer between 1 and 65535");
  }

  const port = Number(value);
  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a decimal integer between 1 and 65535");
  }
  return port;
}