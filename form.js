const form = document.querySelector("form");
const ok = document.getElementById("ok");
const date = document.getElementById("date");

// Today's date in local time, as YYYY-MM-DD
function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}
if (date) date.min = today(); // HTML5 hint: no past dates

// One rule per field: returns an error message, or "" if the value is fine
const rules = {
  name: (v) => (v.length < 2 ? "Enter your name (at least 2 letters)." : ""),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address."),
  phone: (v) => (/^03\d{2}-\d{7}$/.test(v) ? "" : "Use the format 0300-1234567."),
  area: (v) => (v.length < 2 ? "Enter the pickup area." : ""),
  date: (v) => (!v ? "Choose a date." : v < today() ? "The date cannot be in the past." : ""),
  time: (v) => (v ? "" : "Choose a time."),
  seats: (v) => (v >= 1 && v <= 4 ? "" : "Seats must be between 1 and 4."),
  message: (v) => (v.length < 5 ? "Write a message (at least 5 characters)." : ""),
};

function check(input) {
  const rule = rules[input.name];
  const error = rule ? rule(input.value.trim()) : "";
  let box = input.nextElementSibling;
  if (!box || !box.classList.contains("invalid-feedback")) {
    box = document.createElement("div");
    box.className = "invalid-feedback";
    input.after(box);
  }
  box.textContent = error;
  input.classList.toggle("is-invalid", error !== "");
  return error === "";
}

form.noValidate = true; // JavaScript shows the messages instead of the browser
const fields = [...form.querySelectorAll("input")];
fields.forEach((f) => (f.oninput = () => check(f)));

form.onsubmit = (e) => {
  e.preventDefault();
  const allValid = fields.map(check).every(Boolean); // check every field, not just the first
  if (!allValid) {
    ok.classList.add("d-none");
    return;
  }
  form.reset();
  fields.forEach((f) => f.classList.remove("is-invalid"));
  ok.classList.remove("d-none");
};
