import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, test } from "node:test";

import { buildGateway } from "../src/server.ts";

const token = randomBytes(32).toString("base64url");
const gateway = buildGateway({ token });

const authorization = `Bearer ${token}`;

after(async () => {
  await gateway.close();
});

async function sendRequest(body, authenticated = true) {
  return gateway.inject({
    method: "POST",
    url: "/v1/agent/requests",
    headers: authenticated
      ? { authorization }
      : {},
    payload: body,
  });
}

test("rejects unauthenticated agent requests", async () => {
  const response = await sendRequest(
    { message: "Hello" },
    false,
  );

  assert.equal(response.statusCode, 401);
});

test("rejects requests missing a message", async () => {
  const response = await sendRequest({});

  assert.equal(response.statusCode, 400);
});

test("rejects empty messages", async () => {
  const response = await sendRequest({
    message: "",
  });

  assert.equal(response.statusCode, 400);
});

test("rejects whitespace-only messages", async () => {
  const response = await sendRequest({
    message: "   ",
  });

  assert.equal(response.statusCode, 400);
});

test("rejects oversized messages", async () => {
  const response = await sendRequest({
    message: "A".repeat(4097),
  });

  assert.equal(response.statusCode, 400);
});

test("rejects unexpected request properties", async () => {
  const response = await sendRequest({
    message: "Hello",
    executeCommand: true,
  });

  assert.equal(response.statusCode, 400);
});

test("accepts valid input without executing the agent", async () => {
  const response = await sendRequest({
    message: "Hello ShellGremlin",
  });

  assert.equal(response.statusCode, 501);
  assert.match(response.json().error, /not implemented/i);
});

test("rejects malformed JSON", async () => {
  const response = await gateway.inject({
    method: "POST",
    url: "/v1/agent/requests",
    headers: {
      authorization,
      "content-type": "application/json",
    },
    payload: '{"message":',
  });

  assert.equal(response.statusCode, 400);
});
