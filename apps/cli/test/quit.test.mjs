import assert from "node:assert/strict";
import { test } from "node:test";

import { createQuitHandler } from "../src/lifecycle/quit.ts";

test("other keys do not shut down ShellGremlin", () => {
  const events = [];

  const handler = createQuitHandler(
    { destroy: () => events.push("destroy") },
    { close: async () => { events.push("close"); } },
  );

  assert.equal(handler({ name: "x" }), undefined);
  assert.deepEqual(events, []);
});

test("Q closes terminal and gateway", async () => {
  const events = [];

  const handler = createQuitHandler(
    { destroy: () => events.push("destroy") },
    { close: async () => { events.push("close"); } },
  );

  await handler({ name: "q" });

  assert.deepEqual(events, ["destroy", "close"]);
});

test("repeated Q presses do not repeat shutdown", async () => {
  let destroys = 0;
  let closes = 0;

  const handler = createQuitHandler(
    { destroy: () => { destroys++; } },
    { close: async () => { closes++; } },
  );

  const first = handler({ name: "q" });
  const second = handler({ name: "Q" });

  assert.strictEqual(first, second);

  await first;

  assert.equal(destroys, 1);
  assert.equal(closes, 1);
});

test("gateway closes even if terminal cleanup fails", async () => {
  let closed = false;

  const handler = createQuitHandler(
    { destroy: () => { throw new Error("terminal failure"); } },
    { close: async () => { closed = true; } },
  );

  await assert.rejects(
    handler({ name: "q" }),
    /terminal failure/,
  );

  assert.equal(closed, true);
});
