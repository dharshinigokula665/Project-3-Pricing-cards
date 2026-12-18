
var monthly = document.getElementById("monthly");
var yearly = document.getElementById("yearly");

var prices = document.querySelectorAll(".price");
var units = document.querySelectorAll(".unit");

function setPeriod(period) {

  prices.forEach(function(price) {
    price.textContent =
      "₹" + price.dataset[period];
  });

  units.forEach(function(unit) {
    unit.textContent =
      period === "monthly"
      ? "per month"
      : "per year";
  });

  monthly.classList.toggle(
    "active", period === "monthly"
  );

  yearly.classList.toggle(
    "active", period === "yearly"
  );

  monthly.setAttribute(
    "aria-pressed", period === "monthly"
  );

  yearly.setAttribute(
    "aria-pressed", period === "yearly"
  );
}

monthly.addEventListener("click", function() {
  setPeriod("monthly");
});

yearly.addEventListener("click", function() {
  setPeriod("yearly");
});

setPeriod("monthly");
