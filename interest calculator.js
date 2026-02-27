// ✅ Automatically fill today's date
    window.onload = () => {
        const today = new Date();
        document.getElementById("today").value = today.toISOString().split("T")[0];
    };

    // ✅ Handle calculation
    document.getElementById("btn").onclick = function () {
    const principle = parseFloat(document.getElementById("amount").value);
    const rate = parseFloat(document.getElementById("interest").value);
    const initial_date = new Date(document.getElementById("Start_date").value);
    const today_date = new Date(document.getElementById("today").value);

      // Validation
    if (isNaN(principle) || isNaN(rate) || !document.getElementById("Start_date").value) {
        document.querySelector(".result").innerHTML = "⚠️ Please enter all values correctly.";
        return;
    }

      // Time difference in years
    const timeDiff = today_date - initial_date;
      const years = timeDiff / (1000 * 60 * 60 * 24 * 365);

    if (years < 0) {
        document.querySelector(".result").innerHTML = "⚠️ Start date cannot be in the future!";
        return;
    }

      // Simple interest calculation
    const interest_amount = (principle * rate * years) / 100;
    const time_period=interest_amount*12;
    const total_amount = time_period + principle;

      // Display results
    document.querySelector(".result").innerHTML = `
        ✅ Time Period: ${years.toFixed(2)} years<br>
        💵 Simple Interest: ₹${time_period.toFixed(2)}<br>
        💰 Total Amount: ₹${total_amount.toFixed(2)}
    `;
    };