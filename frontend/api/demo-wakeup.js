// A suspended service can return Render's loading HTML before the API responds.
// Only retry the anonymous health read. Callers send their credentials once.
export function createDemoWakeup({ probe, now = Date.now, wait = ms => new Promise(resolve => setTimeout(resolve, ms)) }) {
  let inFlight;
  let lastReady = -Infinity;

  async function check() {
    const started = now();
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const data = await probe();
        if (data?.status === "online" && data.version === "v1") {
          lastReady = now();
          return;
        }
      } catch (error) {
        if (error.response?.status >= 400 && error.response.status < 500) throw error;
      }
      if (attempt === 0) await wait(Math.max(0, 60000 - (now() - started)));
    }
    throw new Error("La demo todavía no está disponible.");
  }

  return function wake() {
    if (now() - lastReady < 60000) return Promise.resolve();
    if (!inFlight) inFlight = check().finally(() => { inFlight = undefined; });
    return inFlight;
  };
}

export function retryAfterSeconds(error) {
  if (error.response?.status !== 429) return 0;
  const seconds = Number(error.response.headers?.["retry-after"]);
  return Number.isSafeInteger(seconds) && seconds > 0 ? seconds : 60;
}
