import { randomBytes } from "node:crypto";

/**
 * Generate a cryptographically random gateway authentication token.
 *
 * The token contains 256 bits of randomness and is encoded
 * using URL-safe Base64.
 *
 * The caller is responsible for secure storage.
 */
export function generateGatewayToken(): string {
  return randomBytes(32).toString("base64url");
}
