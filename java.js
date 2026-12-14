// java.js – live clock + BMI calculator
// (dark mode and page switching are inside index.html)

// ---------- Live clock (home page) ----------
var clockEl = document.getElementById("clock");
if (clockEl) {
  var dateEl = document.getElementById("date");
  var utcEl = document.getElementById("utc");

  function updateClock() {
    var now = new Date();
    clockEl.textContent = now.toLocaleTimeString();
    dateEl.textContent = now.toLocaleDateString(undefined, {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
    utcEl.textContent = "UTC: " + now.toUTCString().slice(17, 25);
  }
  updateClock();
  setInterval(updateClock, 1000);
}

// ---------- BMI calculator ----------
var bmiBtn = document.getElementById("bmiBtn");
if (bmiBtn) {
  bmiBtn.addEventListener("click", function () {
    var weight = parseFloat(document.getElementById("weight").value);
    var heightCm = parseFloat(document.getElementById("height").value);
    var result = document.getElementById("bmiResult");

    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
      result.textContent = "Please enter a valid weight and height.";
      return;
    }

    var h = heightCm / 100;
    var bmi = weight / (h * h);
    var category;
    if (bmi < 18.5) { category = "Underweight"; }
    else if (bmi < 25) { category = "Normal weight"; }
    else if (bmi < 30) { category = "Overweight"; }
    else { category = "Obese"; }

    result.textContent = "Your BMI is " + bmi.toFixed(1) + " (" + category + ")";
  });
}