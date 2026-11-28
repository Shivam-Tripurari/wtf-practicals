
function interestcalculator() {
    let age = Number(document.getElementById("age").value);
    let amount = Number(document.getElementById("amount").value);
    let rate = Number(document.getElementById("rate").value);
    let time = Number(document.getElementById("time").value);

    if (age >= 18) {
        if (amount <= 0 || rate < 0 || time <= 0) {
            document.getElementById("result").innerHTML = "Please enter valid values.";
        }
        else {
            let interest = (amount * rate * time) / 100;
            let total = amount + interest;

            document.getElementById("result").innerHTML =
                "Simple Interest = " + interest.toFixed(2) +
                "<br>Total Amount = " + total.toFixed(2);
        }
    }
    else {
        document.getElementById("result").innerHTML =
            "You must be 18 or older to use this calculator.";
    }
}
