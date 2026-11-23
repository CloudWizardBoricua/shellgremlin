import { initializeGateway } from "../../../gateway/src/runtime.ts";
import { generateGatewayToken } from "../../../gateway/src/token.ts";
import { getGatewayHealth } from "./health.ts";

/**
 * Initialize an authenticated, in-process gateway session.
 *
 * No network listener is started.
 * Credentials remain in process memory.
 */
export async function createLocalGatewaySession() {
  const token = generateGatewayToken();
  const gateway = await initializeGateway(token);

  try {
    await getGatewayHealth(gateway, token);
  } catch (error) {
    await gateway.close();
    throw error;
  }

  return {
    async checkHealth() {
      return getGatewayHealth(gateway, token);
    },

    isListening() {
      return gateway.server.listening;
    },

    async close() {
      await gateway.close();
    },
  };
}
