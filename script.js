// script.js – join page form (safe on every page)

var water = document.getElementById("water");
if (water) {
  water.addEventListener("input", function () {
    document.getElementById("waterOut").textContent = water.value;
  });
}

var form = document.getElementById("healthForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value;
    document.getElementById("formMsg").textContent =
      "Thank you, " + name + "! Welcome to the Health Club.";
    form.reset();
    document.getElementById("waterOut").textContent = "4";
  });
}