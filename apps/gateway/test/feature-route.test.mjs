import test from "node:test";
import assert from "node:assert/strict";

import { buildGateway } from "../src/server.ts";
import { generateGatewayToken } from "../src/token.ts";

test("feature catalog requires authentication", async () => {
  const token = generateGatewayToken();
  const gateway = buildGateway({ token });

  try {
    const response = await gateway.inject({
      method: "GET",
      url: "/v1/features",
    });

    assert.equal(response.statusCode, 401);
  } finally {
    await gateway.close();
  }
});

test("authenticated feature catalog lists 34 disabled features", async () => {
  const token = generateGatewayToken();
  const gateway = buildGateway({ token });

  try {
    const response = await gateway.inject({
      method: "GET",
      url: "/v1/features",
      headers: {
        authorization: `Bearer ${token}`,
      },
    });

    assert.equal(response.statusCode, 200);

    const body = response.json();

    assert.equal(body.features.length, 34);

    for (const feature of body.features) {
      assert.equal(feature.enabled, false);
    }
  } finally {
    await gateway.close();
  }
});

test("agent execution remains unavailable", async () => {
  const token = generateGatewayToken();
  const gateway = buildGateway({ token });

  try {
    const response = await gateway.inject({
      method: "POST",
      url: "/v1/agent/requests",
      headers: {
        authorization: `Bearer ${token}`,
      },
      payload: {
        message: "Execute a task",
      },
    });

    assert.equal(response.statusCode, 501);
  } finally {
    await gateway.close();
  }
});
