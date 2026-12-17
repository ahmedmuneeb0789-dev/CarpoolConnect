const $ = (id) => document.getElementById(id);
loadRides("../data/rides.csv").then((rides) => {
  const sum = (k) => rides.reduce((t, r) => t + Number(r[k]), 0);
  const cards = [
    ["Ride offers", rides.length],
    ["Seats offered", sum("Seats")],
    ["Average fare", "Rs " + Math.round(sum("Fare") / rides.length)],
  ];
  $("cards").innerHTML = cards
    .map(
      ([t, v]) => `<div class="col-md-4"><div class="ride">${t}<h2>${v}</h2></div></div>`,
    )
    .join("");
  const count = {};
  rides.forEach((r) => (count[r.Route] = (count[r.Route] || 0) + 1));
  const top = Object.entries(count).sort((a, b) => b[1] - a[1])
    .slice(0, 6); // top 6 routes
  $("chart").innerHTML = top
    .map(
      ([route, n]) =>
        `<div>${route} (${n})<div class="progress mb-2"><div class="progress-bar bg-warning" style="width:${(n / top[0][1]) * 100}%"></div></div></div>`,
    )
    .join("");
});
function split() {
  const km = +$("km").value,
    rate = +$("rate").value,
    seats = +$("seats").value;
  $("share").textContent =
    km > 0 && rate > 0 && seats >= 1
      ? "Each passenger pays Rs " + Math.ceil((km * rate) / seats)
      : "Enter positive numbers.";
}
["km", "rate", "seats"].forEach((id) => ($(id).oninput = split));
split();
