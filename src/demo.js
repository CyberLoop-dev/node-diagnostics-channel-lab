import { channel } from "node:diagnostics_channel";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const started = channel("lab.operation.started");
const completed = channel("lab.operation.completed");

export function observe(callback) {
  const onStarted = (message, name) => callback({ channel: name, message });
  const onCompleted = (message, name) => callback({ channel: name, message });
  started.subscribe(onStarted);
  completed.subscribe(onCompleted);
  return () => {
    started.unsubscribe(onStarted);
    completed.unsubscribe(onCompleted);
  };
}

export function publishDemo() {
  const operationId = "demo-001";
  started.publish({ operationId, action: "read-local-records" });
  completed.publish({ operationId, status: "ok", records: 3, durationMs: 4 });
}

export function runDemo() {
  const events = [];
  const stop = observe((event) => events.push(event));
  publishDemo();
  stop();
  return events;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  for (const event of runDemo()) {
    console.log(JSON.stringify(event));
  }
}
