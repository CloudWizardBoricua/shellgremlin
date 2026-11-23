import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createLocalGatewaySession,
} from "../src/gateway/session.ts";

test("gateway session closes and rejects further requests", async () => {
  const session = await createLocalGatewaySession();
  let closed = false;

  try {
    assert.equal(await session.checkHealth(), "ok");
    assert.equal(session.isListening(), false);

    await session.close();
    closed = true;

    await assert.rejects(
      () => session.checkHealth(),
    );
  } finally {
    if (!closed) {
      await session.close();
    }
  }
});
