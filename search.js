const ids = { area: "Area", day: "Day", time: "Time" };
const $ = (id) => document.getElementById(id);
let rides = [],
  shown = [];

function show() {
  // keep a ride only if it matches every chosen filter
  shown = rides.filter((r) =>
    Object.entries(ids).every(([id, k]) => !$(id).value || r[k] === $(id).value),
  );
  $("count").textContent = shown.length
    ? shown.length + (shown.length === 1 ? " ride found" : " rides found")
    : "No ride found. Try another filter.";
  $("list").innerHTML = shown
    .map(
      (r) =>
        `<div class="col-md-4"><div class="ride"><h5>${r.Route}</h5>${r.Day}, ${r.Time}<br>${r.Seats} ${r.Seats === "1" ? "seat" : "seats"}, Rs ${r.Fare} each<br>${r.Contact}</div></div>`,
    )
    .join("");
}
loadRides("../data/rides.csv")
  .then((data) => {
    rides = data;
    for (const [id, k] of Object.entries(ids)) {
      [...new Set(rides.map((r) => r[k]))]
        .sort()
        .forEach((v) => $(id).add(new Option(v, v)));
      $(id).onchange = show;
    }
    show();
  })
  .catch(
    () =>
      ($("count").textContent = "Could not load rides. Run the site from a web server."),
  );

$("dl").onclick = () => {
  if (!shown.length) return;
  const csv = [Object.keys(shown[0]), ...shown.map(Object.values)]
    .map((r) => r.join(","))
    .join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "rides-results.csv";
  a.click();
};
