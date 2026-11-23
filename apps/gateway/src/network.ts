/**
 * Local-only network configuration for ShellGremlin.
 *
 * Network listeners must use this configuration.
 * Binding to external interfaces is not permitted.
 */

export const GATEWAY_HOST = "127.0.0.1" as const;

export function getGatewayListenOptions(port = 18891) {
  if (
    !Number.isSafeInteger(port) ||
    port < 1024 ||
    port > 65535
  ) {
    throw new RangeError("Invalid gateway port.");
  }

  return {
    host: GATEWAY_HOST,
    port,
  };
}
