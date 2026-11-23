import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createLocalGatewaySession,
} from "../src/gateway/session.ts";

test("local gateway session authenticates without opening a port", async () => {
  const session = await createLocalGatewaySession();

  try {
    assert.equal(session.isListening(), false);
    assert.equal(await session.checkHealth(), "ok");
  } finally {
    await session.close();
  }
});
