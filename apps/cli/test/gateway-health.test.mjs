import assert from "node:assert/strict";
import { test } from "node:test";

import { buildGateway } from "../../gateway/src/server.ts";
import { generateGatewayToken } from "../../gateway/src/token.ts";
import { getGatewayHealth } from "../src/gateway/health.ts";

test("CLI authenticates with the gateway", async () => {
  const token = generateGatewayToken();
  const gateway = buildGateway({ token });

  try {
    const result = await getGatewayHealth(gateway, token);

    assert.equal(result, "ok");
  } finally {
    await gateway.close();
  }
});

test("CLI rejects unauthorized gateway responses", async () => {
  const gateway = buildGateway({
    token: generateGatewayToken(),
  });

  try {
    await assert.rejects(
      getGatewayHealth(gateway, generateGatewayToken()),
      /HTTP 401/,
    );
  } finally {
    await gateway.close();
  }
});

test("CLI rejects invalid authentication tokens", async () => {
  const gateway = buildGateway({
    token: generateGatewayToken(),
  });

  try {
    await assert.rejects(
      getGatewayHealth(gateway, ""),
      /Invalid gateway authentication token/,
    );
  } finally {
    await gateway.close();
  }
});
