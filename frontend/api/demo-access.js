import axios from "axios";
import { healthUrl, renderDemo } from "../config/connections.js";
import { createDemoWakeup } from "./demo-wakeup.js";

const wake = createDemoWakeup({
  probe: () => axios.get(healthUrl, {
    timeout: 40000,
    headers: { Accept: "application/json" },
  }).then(response => response.data),
});

export async function prepareDemoAccess(signal) {
  if (renderDemo) await wake();
  signal.throwIfAborted();
}
