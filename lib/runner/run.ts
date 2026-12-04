export type RunnerResult =
  | { results: Array<{ pass: boolean; got: unknown }> }
  | { error: string }
  | { timeout: true };

export function runWorker(worker: Worker, message: unknown, ms = 5000): Promise<RunnerResult> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      worker.terminate();
      resolve({ timeout: true });
    }, ms);
    worker.onmessage = (event) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(event.data as RunnerResult);
    };
    worker.postMessage(message);
  });
}
