/* Menjalankan CPython (Pyodide) di dalam Web Worker agar UI tidak freeze. */
const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

let pyodide = null;
let stdinQueue = [];

self.onmessage = async (event) => {
  const msg = event.data;

  if (msg.type === "boot") {
    try {
      importScripts(PYODIDE_URL + "pyodide.js");
      pyodide = await loadPyodide({ indexURL: PYODIDE_URL });
      pyodide.setStdout({ batched: (d) => self.postMessage({ type: "stdout", data: d }) });
      pyodide.setStderr({ batched: (d) => self.postMessage({ type: "stderr", data: d }) });
      pyodide.setStdin({
        stdin: () => (stdinQueue.length ? stdinQueue.shift() : ""),
        autoEOF: false,
      });
      self.postMessage({ type: "ready" });
    } catch (err) {
      self.postMessage({ type: "bootfail", data: String(err) });
    }
    return;
  }

  if (msg.type === "run") {
    stdinQueue = Array.isArray(msg.stdin) ? msg.stdin.slice() : [];
    try {
      await pyodide.runPythonAsync(msg.code);
      self.postMessage({ type: "done" });
    } catch (err) {
      self.postMessage({ type: "error", data: err && err.message ? err.message : String(err) });
    }
  }
};