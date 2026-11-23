import assert from "node:assert/strict";
import { test } from "node:test";

import { initializeGateway } from "../src/runtime.ts";
import { generateGatewayToken } from "../src/token.ts";

test("gateway initializes without opening a port", async () => {
  const gateway = await initializeGateway(generateGatewayToken());

  try {
    assert.equal(gateway.server.listening, false);
  } finally {
    await gateway.close();
  }
});

test("initialized gateway enforces authentication", async () => {
  const token = generateGatewayToken();
  const gateway = await initializeGateway(token);

  try {
    const unauthorized = await gateway.inject({
      method: "GET",
      url: "/health",
    });

    assert.equal(unauthorized.statusCode, 401);

    const authorized = await gateway.inject({
      method: "GET",
      url: "/health",
      headers: {
        authorization: `Bearer ${token}`,
      },
    });

    assert.equal(authorized.statusCode, 200);
  } finally {
    await gateway.close();
  }
});

test("gateway refuses initialization without credentials", async () => {
  await assert.rejects(
    initializeGateway(""),
    /valid gateway authentication token/,
  );
});

test("gateway shuts down cleanly", async () => {
  const gateway = await initializeGateway(generateGatewayToken());

  await gateway.close();

  assert.equal(gateway.server.listening, false);
});
