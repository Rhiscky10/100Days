function calculateTip() {
    const bill = parseFloat(document.getElementById("billAmount").value);
    const tipPercent = parseFloat(document.getElementById("tipPercentage").value);
    const currency = document.getElementById("currency").value;
  
    if (isNaN(bill) || bill <= 0) {
      document.getElementById("result").textContent = "Please enter a valid bill amount.";
      return;
    }
  
    const tip = bill * tipPercent;
    const total = bill + tip;
  
    document.getElementById("result").textContent =
      `Tip: ${currency}${tip.toFixed(2)} | Total: ${currency}${total.toFixed(2)}`;
  }
  
  // Dark mode toggle
  const toggle = document.getElementById("darkModeToggle");
  toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");
  });
  