import assert from "node:assert/strict";
import { test } from "node:test";

import {
  GATEWAY_HOST,
  getGatewayListenOptions,
} from "../src/network.ts";

test("gateway uses IPv4 loopback", () => {
  assert.equal(GATEWAY_HOST, "127.0.0.1");
  assert.deepEqual(getGatewayListenOptions(), {
    host: "127.0.0.1",
    port: 18891,
  });
});

test("custom ports retain loopback binding", () => {
  assert.deepEqual(getGatewayListenOptions(19000), {
    host: "127.0.0.1",
    port: 19000,
  });
});

test("invalid gateway ports are rejected", () => {
  for (const port of [0, 80, -1, 65536, 1.5, NaN]) {
    assert.throws(
      () => getGatewayListenOptions(port),
      RangeError,
    );
  }
});
