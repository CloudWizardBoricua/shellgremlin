import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { test } from "node:test";

import { buildGateway } from "../src/server.ts";

test("gateway rejects missing credentials", async () => {
  const token = randomBytes(32).toString("base64url");
  const gateway = buildGateway({ token });

  try {
    const response = await gateway.inject({
      method: "GET",
      url: "/health",
    });

    assert.equal(response.statusCode, 401);
  } finally {
    await gateway.close();
  }
});

test("gateway rejects incorrect credentials", async () => {
  const token = randomBytes(32).toString("base64url");
  const incorrect = randomBytes(32).toString("base64url");

  const gateway = buildGateway({ token });

  try {
    const response = await gateway.inject({
      method: "GET",
      url: "/health",
      headers: {
        authorization: `Bearer ${incorrect}`,
      },
    });

    assert.equal(response.statusCode, 401);
  } finally {
    await gateway.close();
  }
});

test("gateway accepts valid credentials", async () => {
  const token = randomBytes(32).toString("base64url");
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
    assert.equal(response.json().status, "ok");
  } finally {
    await gateway.close();
  }
});

test("gateway refuses invalid token configuration", () => {
  assert.throws(
    () => buildGateway({ token: "" }),
    /valid gateway authentication token/,
  );

  assert.throws(
    () => buildGateway({ token: "short" }),
    /valid gateway authentication token/,
  );
});
