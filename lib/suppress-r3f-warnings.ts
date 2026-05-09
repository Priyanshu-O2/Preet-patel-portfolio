// R3F v9 creates `new THREE.Clock()` internally for useFrame timing.
// three.js ≥0.183 marks THREE.Clock as deprecated (replaced by THREE.Timer).
// This filter removes that specific upstream noise until R3F migrates internally.
// All other console.warn calls are passed through unchanged.
if (typeof window !== "undefined") {
  const _warn = console.warn.bind(console);
  console.warn = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("THREE.Clock")) return;
    _warn(...args);
  };
}
