// Shared helpers
async function loadRides(path) {
  const text = await (await fetch(path)).text();
  const [head, ...lines] = text.trim().split(/\r?\n/);
  const keys = head.replace(/^\uFEFF/, "").split(",");
  return lines.map((l) => Object.fromEntries(l.split(",").map((v, i) => [keys[i], v])));
}
