const nights = document.getElementById("nights");
const count = document.getElementById("night-count");
const formulaNights = document.getElementById("formula-nights");
const uplift = document.getElementById("uplift");
const outlook = document.getElementById("outlook");
const euros = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

// The November assumptions and the base annual forecast come from the downloadable model.
const nightlyRentCents = 3560;
const baseAnnualIncomeCents = 179220470;

function updateScenario() {
  const additionalNights = nights.valueAsNumber;
  const extraIncomeCents = additionalNights * nightlyRentCents;
  count.value = String(additionalNights);
  formulaNights.textContent = additionalNights === 1 ? "1 night" : additionalNights + " nights";
  nights.setAttribute("aria-valuetext", additionalNights + " additional bed-nights");
  uplift.textContent = euros.format(extraIncomeCents / 100);
  outlook.textContent = euros.format((baseAnnualIncomeCents + extraIncomeCents) / 100);
}

nights.addEventListener("input", updateScenario);
updateScenario();
