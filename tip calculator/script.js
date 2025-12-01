// DOM elements
let billAmount = document.getElementById("billAmount");
let tipPercentage = document.getElementById("tipPercentage");
let tipResult = document.getElementById("tipResult");
let totalResult = document.getElementById("totalResult");
let calculateButton = document.getElementById("calculateBtn");

// Arrow function (pure calculation)
const calculateTipAmount = (bill, tipPercent) => {
    let tipDecimal = tipPercent / 100;
    return bill * tipDecimal;
};

// Normal function (handles UI + logic)
function handleCalculateTip() {
    let billValue = billAmount.value;
    let tipValue = tipPercentage.value;

    let numericBill = Number(billValue);
    let numericTip = Number(tipValue);

    // Optional basic validation
    if (numericBill <= 0 || numericTip < 0) {
        tipResult.textContent = "Please enter valid values";
        totalResult.textContent = "";
        return;
    }

    let tipAmount = calculateTipAmount(numericBill, numericTip);
    let totalAmount = numericBill + tipAmount;

    tipResult.textContent = `Tip Amount: ${tipAmount.toFixed(2)}`;
    totalResult.textContent = `Total Amount: ${totalAmount.toFixed(2)}`;
}

// Event listener
calculateButton.addEventListener("click", handleCalculateTip);


 