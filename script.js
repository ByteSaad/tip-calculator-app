/* ===============================
   DOM Element References
   =============================== */

// All number input fields (Bill, Custom Tip, People)
const numberInputs = document.querySelectorAll("input[type = 'number']");

// Bill input elements
const billSection = document.querySelector(".bill-section");
const inputBill = document.querySelector("#bill-input");
const billError = billSection.querySelector(".error-message");

// Tip selection elements (radio + custom input)
const tipOptionsContainer = document.querySelector(".tip-options");
const tipOptions = document.querySelectorAll(".tip-option");
const radioBtns = document.querySelectorAll("input[type = 'radio']");
const tipCustomInput = document.querySelector(".tip-custom-input");
const tipError = tipOptionsContainer.querySelector(".tip-error-message");

// Number of people elements
const peopleSection = document.querySelector(".number-of-people");
const peopleInput = document.querySelector("#people-input");
const peopleError = peopleSection.querySelector(".error-message");

// Result display elements
const tipValue = document.querySelector(".tip-per-person");
const totalValue = document.querySelector(".total-per-person");

// Action buttons
const btnCalculate = document.querySelector(".btn-calculate");
const btnReset = document.querySelector(".btn-reset");

/* ===============================
   Application State Variables
   =============================== */

let tipRate;
let selectedTipRadio;

/* ===============================
   Error Messages
   Centralized for maintainability
      =============================== */

const errors = {
  maxBill: "Bill cannot exceed $1,000,000.",
  cannotBeZero: "Value cannot be zero.",
  tipRequired: "Select a tip percentage",
};

/* ===============================
   Tip Selection (Radio Buttons)
   =============================== */

radioBtns.forEach((radioBtn) => {
  radioBtn.addEventListener("click", (e) => {
    selectedTipRadio = e.target;

    tipError.textContent = "";
    tipOptionsContainer.classList.remove("has-error");
    tipError.setAttribute("aria-hidden", "true");

    tipRate = radioBtn.value / 100;

    tipOptions.forEach((tipOption) => {
      tipOption.classList.remove("is-active");
    });

    let tipOption = e.target.closest(".tip-option");
    tipOption.classList.add("is-active");
  });
});

/* ===============================
   Calculation Logic
   =============================== */

function calculate(tipRate) {
  const bill = Number(inputBill.value);
  const people = Number(peopleInput.value);

  // Calculate tip amount
  let tipTotal = bill * tipRate;

  // Calculate tip per person
  let tipPerPerson = tipTotal / people;

  // Calculate total per person
  let totalPerPerson = (bill + tipTotal) / people;

  // Update UI
  tipValue.textContent = ` $${tipPerPerson.toFixed(2)}`;
  totalValue.textContent = `$${totalPerPerson.toFixed(2)}`;

  // Enable reset button
  btnReset.removeAttribute("disabled");
  btnReset.classList.add("btn-reset-active");
}

/* ===============================
   Generic Error Handler
   Shows validation errors in UI
   =============================== */

function showError(container, errorElement, message) {
  errorElement.textContent = message;
  container.classList.add("has-error");
  errorElement.setAttribute("aria-hidden", "false");
}

/* ===============================
   Calculate Button Logic
   Handles validation and calculation
   =============================== */

btnCalculate.addEventListener("click", () => {
  const bill = Number(inputBill.value);
  const people = Number(peopleInput.value);
  const customTipValue = Number(tipCustomInput.value);


  // Validate all fields at once
  if (bill <= 0 && people <= 0 && !selectedTipRadio && customTipValue <= 0) {
    showError(billSection, billError, errors.cannotBeZero);
    showError(peopleSection, peopleError, errors.cannotBeZero);
    showError(tipOptionsContainer, tipError, errors.tipRequired);
    return;
  }

  // Bill validation
  if (bill <= 0) {
    showError(billSection, billError, errors.cannotBeZero);
    return;
  }

  if (bill > 1000000) {
    showError(billSection, billError, errors.maxBill);
    return;
  }

  // Tip validation
  if (!selectedTipRadio && customTipValue <= 0) {
    showError(tipOptionsContainer, tipError, errors.tipRequired);
    return;
  }

  // People validation
  if (people <= 0) {
    showError(peopleSection, peopleError, errors.cannotBeZero);
    return;
  }

  // Determine final tip rate
  const finalTipRate = selectedTipRadio ? tipRate : customTipValue / 100;

  // Run calculation
  calculate(finalTipRate);
});

/* ===============================
   Reset Button Logic
   Clears inputs and UI state
   =============================== */

btnReset.addEventListener("click", () => {
  // Reset displayed values
  tipValue.textContent = " $0.00";
  totalValue.textContent = "$0.00";

  // Clear all input fields
  numberInputs.forEach((input) => {
    input.value = "";
  });

  // Remove active tip selections
  tipOptions.forEach((tipOption) => {
    tipOption.classList.remove("is-active");
  });

  

  // Reset selected radio state
  selectedTipRadio = null;

  // Focus bill input
  inputBill.focus();

  // Disable reset button
  btnReset.classList.remove("btn-reset-active");
  btnReset.setAttribute("disabled", true);
});

/* ===============================
   Radio Button Behavior
   Clears custom tip input
   =============================== */

radioBtns.forEach((radioBtn) => {
  radioBtn.addEventListener("change", () => {
    tipCustomInput.value = "";
  });
});

/* ===============================
   Custom Tip Input Behavior
   Clears radio selection
   =============================== */

tipCustomInput.addEventListener("focus", () => {
  radioBtns.forEach((radioBtn) => {
    radioBtn.checked = false;
  });

  tipOptions.forEach((tipOption) => {
    tipOption.classList.remove("is-active");
  });

  tipError.textContent = "";
  tipOptionsContainer.classList.remove("has-error");
  tipError.setAttribute("aria-hidden", "true");

  selectedTipRadio = null;
});

/* ===============================
   Input Focus Behavior
   Clears validation errors
   =============================== */

inputBill.addEventListener("focus", () => {
  billError.textContent = "";
  billSection.classList.remove("has-error");
  billError.setAttribute("aria-hidden", "true");
});

peopleInput.addEventListener("focus", () => {
  peopleError.textContent = "";
  peopleSection.classList.remove("has-error");
  peopleError.setAttribute("aria-hidden", "true");
});
