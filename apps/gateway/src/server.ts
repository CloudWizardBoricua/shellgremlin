import { createHash, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { createFeatureRegistry } from "../../core/src/feature-registry.ts";
import Fastify from "fastify";

interface GatewayOptions {
  token: string;
}

export function buildGateway(options: GatewayOptions) {
  // Require a 32-byte, base64url-encoded token.
  if (!/^[A-Za-z0-9_-]{43}$/.test(options?.token ?? "")) {
    throw new Error("A valid gateway authentication token is required.");
  }

  const expectedHash = createHash("sha256")
    .update(options.token)
    .digest();

  const gateway = Fastify({
    logger: false,
    bodyLimit: 65536,
    ajv: {
      customOptions: {
        removeAdditional: false,
      },
    },
  });

  gateway.addHook("onRequest", async (request, reply) => {
    const authorization = request.headers.authorization;

    const suppliedToken =
      authorization?.match(/^Bearer ([A-Za-z0-9_-]{43})$/i)?.[1];

    const authenticated = suppliedToken
      ? timingSafeEqual(
          createHash("sha256").update(suppliedToken).digest(),
          expectedHash,
        )
      : false;

    if (!authenticated) {
      return reply.code(401).send({
        error: "Unauthorized",
      });
    }
  });

  gateway.get("/health", async () => ({
    service: "shellgremlin-gateway",
    status: "ok",
  }));

  // Read-only feature discovery.
  // Authentication is enforced by the existing gateway hook.
  const manifest = JSON.parse(
    readFileSync(
      new URL(
        "../../../shellgremlin-blueprint-v2/manifest.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );

  const registry = createFeatureRegistry(manifest);

  gateway.get("/v1/features", async () => ({
    features: registry.list(),
  }));


  // Validate requests without executing agent operations.
  gateway.post(
    "/v1/agent/requests",
    {
      schema: {
        body: {
          type: "object",
          required: ["message"],
          additionalProperties: false,
          properties: {
            message: {
              type: "string",
              minLength: 1,
              maxLength: 4096,
              pattern: "\\S",
            },
          },
        },
      },
    },
    async (_request, reply) => {
      return reply.code(501).send({
        error: "Agent execution is not implemented.",
      });
    },
  );

  return gateway;
}
