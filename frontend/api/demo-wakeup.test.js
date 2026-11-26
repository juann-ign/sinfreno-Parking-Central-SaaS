import assert from "node:assert/strict";
import test from "node:test";
import { createDemoWakeup, retryAfterSeconds } from "./demo-wakeup.js";

test("concurrent access intents share activation and one retry after a spin-up page", async () => {
  let now = 0;
  let requests = 0;
  const waits = [];
  const wake = createDemoWakeup({
    probe: async () => ++requests === 1 ? "<html>Loading</html>" : { status: "online", version: "v1" },
    now: () => now,
    wait: async ms => { now += ms; waits.push(ms); },
  });
  const discovery = wake();
  assert.equal(wake(), discovery);
  await discovery;
  await wake();
  assert.equal(requests, 2);
  assert.deepEqual(waits, [60000]);
  now += 61000;
  assert.equal(requests, 2); // No keepalive during inactivity.
  await wake();
  assert.equal(requests, 3);
});

test("a temporarily unavailable API consumes at most two health probes per activation", async () => {
  let requests = 0;
  const wake = createDemoWakeup({
    probe: async () => { requests++; throw new Error("API unreachable"); },
    wait: async () => {},
  });
  await assert.rejects(wake(), /todavía no está disponible/);
  assert.equal(requests, 2);
  await assert.rejects(wake(), /todavía no está disponible/);
  assert.equal(requests, 4);
});

test("a limited request reports Retry-After and cannot trigger automatic retries", async () => {
  const limited = { response: { status: 429, headers: { "retry-after": "37" } } };
  const wake = createDemoWakeup({
    probe: async () => { throw limited; },
    wait: async () => assert.fail("Unexpected automatic retry"),
  });
  await assert.rejects(wake(), error => error === limited);
  assert.equal(retryAfterSeconds(limited), 37);
  assert.equal(retryAfterSeconds({ response: { status: 429 } }), 60);
  assert.equal(retryAfterSeconds({ response: { status: 401 } }), 0);
});
