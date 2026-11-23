import { buildGateway } from "./server.ts";

/**
 * Initialize ShellGremlin's gateway without opening a network port.
 *
 * The caller supplies an authentication token and owns shutdown.
 */
export async function initializeGateway(token: string) {
  const gateway = buildGateway({ token });

  try {
    await gateway.ready();
    return gateway;
  } catch (error) {
    await gateway.close();
    throw error;
  }
}
