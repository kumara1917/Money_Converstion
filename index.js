
//JS
document.addEventListener("DOMContentLoaded", async function () {
      const apiKey = "apikey";// Your API key
    const fromCurrency = document.getElementById("fromCurrency");
    const toCurrency = document.getElementById("toCurrency");
    const amountInput = document.getElementById("amount");
    const resultText = document.getElementById("result");

    // Fetch available currencies and populate dropdowns
    async function loadCurrencies() {
        try {
            const response = await fetch(`https://v6.exchangerate-api.com/v6/67a05cf57673a1c74edb25c3/codes`);
            const data = await response.json();

            if (data.result === "success") {
                data.supported_codes.forEach(currency => {
                    let option1 = new Option(`${currency[1]} (${currency[0]})`, currency[0]);
                    let option2 = new Option(`${currency[1]} (${currency[0]})`, currency[0]);
                    fromCurrency.appendChild(option1);
                    toCurrency.appendChild(option2);
                });

                fromCurrency.value = "USD"; // Default selection
                toCurrency.value = "INR";   // Default selection
            }
        } catch (error) {
            console.error("Error loading currencies:", error);
        }
    }

    // Prevent negative numbers in the amount input field
    amountInput.addEventListener("input", function () {
        if (amountInput.value < 0) {
            amountInput.value = Math.abs(amountInput.value); // Convert to positive
        }
    });

    // Convert currency
    async function convertCurrency() {
        let amount = parseFloat(amountInput.value);
        if (isNaN(amount) || amount <= 0) {
            resultText.innerText = "Enter a valid positive amount.";
            return;
        }

        try {
            const response = await fetch(`https://v6.exchangerate-api.com/v6/67a05cf57673a1c74edb25c3/latest/${fromCurrency.value}`);
            const data = await response.json();

            if (data.result === "success") {
                let rate = data.conversion_rates[toCurrency.value];
                let convertedAmount = (amount * rate).toFixed(2);
                resultText.innerText = `${amount} ${fromCurrency.value} = ${convertedAmount} ${toCurrency.value}`;
            } else {
                resultText.innerText = "Conversion failed. Try again.";
            }
        } catch (error) {
            console.error("Error fetching exchange rate:", error);
            resultText.innerText = "Error fetching data.";
        }
    }

    document.querySelector("button").addEventListener("click", convertCurrency);
    loadCurrencies();
});
 