const calculateBtn = document.getElementById("calculate");
const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const totalSpan = document.getElementById("total");
const tipAmountSpan = document.getElementById("tipAmount");
const presetButtons = document.querySelectorAll(".tip-btn");

function normalizeValue(value) {
  const number = parseFloat(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
}

function updateActiveTipButton() {
  const currentTip = normalizeValue(tipInput.value).toString();

  presetButtons.forEach((button) => {
    const isActive = button.dataset.tip === currentTip;
    button.classList.toggle("active", isActive);
  });
}

function formatCurrency(value) {
  return `$${value.toFixed(2)}`;
}

function calculateTotal() {
  const billValue = normalizeValue(billInput.value);
  const tipValue = normalizeValue(tipInput.value);

  const tipAmount = billValue * (tipValue / 100);
  const totalValue = billValue + tipAmount;

  tipAmountSpan.innerText = formatCurrency(tipAmount);
  totalSpan.innerText = formatCurrency(totalValue);
}

presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tipInput.value = button.dataset.tip;
    updateActiveTipButton();
  });
});

billInput.addEventListener("input", () => {
  if (billInput.value < 0) {
    billInput.value = 0;
  }
});

tipInput.addEventListener("input", () => {
  if (tipInput.value < 0) {
    tipInput.value = 0;
  }
  updateActiveTipButton();
});

calculateBtn.addEventListener("click", calculateTotal);

updateActiveTipButton();