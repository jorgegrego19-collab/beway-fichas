const nights = document.getElementById("nights");
const count = document.getElementById("night-count");
const uplift = document.getElementById("uplift");
const outlook = document.getElementById("outlook");
const euros = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0
});

// The November assumptions and the base annual forecast come from the downloadable model.
const nightlyRent = 35.6;
const baseAnnualIncome = 1792204.7;

function updateScenario() {
  const additionalNights = nights.valueAsNumber;
  const extraIncome = additionalNights * nightlyRent;
  count.value = String(additionalNights);
  nights.setAttribute("aria-valuetext", additionalNights + " additional bed-nights");
  uplift.textContent = (extraIncome > 0 ? "+" : "") + euros.format(extraIncome);
  outlook.textContent = euros.format(baseAnnualIncome + extraIncome);
}

nights.addEventListener("input", updateScenario);
updateScenario();
