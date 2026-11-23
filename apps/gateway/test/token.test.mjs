import assert from "node:assert/strict";
import { test } from "node:test";

import { buildGateway } from "../src/server.ts";
import { generateGatewayToken } from "../src/token.ts";

test("generates 256-bit gateway tokens", () => {
  const token = generateGatewayToken();

  assert.match(token, /^[A-Za-z0-9_-]{43}$/);
  assert.equal(Buffer.from(token, "base64url").length, 32);
});

test("generates unique tokens", () => {
  const tokens = new Set(
    Array.from({ length: 100 }, generateGatewayToken),
  );

  assert.equal(tokens.size, 100);
});

test("generated tokens authenticate successfully", async () => {
  const token = generateGatewayToken();
  const gateway = buildGateway({ token });

  try {
    const response = await gateway.inject({
      method: "GET",
      url: "/health",
      headers: {
        authorization: `Bearer ${token}`,
      },
    });

    assert.equal(response.statusCode, 200);
  } finally {
    await gateway.close();
  }
});
