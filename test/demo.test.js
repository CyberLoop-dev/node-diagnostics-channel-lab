import test from "node:test";
import assert from "node:assert/strict";
import { runDemo, observe, publishDemo } from "../src/demo.js";

test("publishes start and completion messages", () => {
  const events = runDemo();
  assert.equal(events.length, 2);
  assert.equal(events[0].channel, "lab.operation.started");
  assert.equal(events[1].channel, "lab.operation.completed");
  assert.equal(events[0].message.operationId, events[1].message.operationId);
});

test("observer cleanup stops later notifications", () => {
  const events = [];
  const stop = observe((event) => events.push(event));
  publishDemo();
  stop();
  publishDemo();
  assert.equal(events.length, 2);
});
