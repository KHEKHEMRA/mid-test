
console.log("Hello, JavaScript to External file");
let amount = 300;
function withdraw(money) {
    if (amount >= money) {

        amount = amount - money;

        document.getElementById("balance").innerText = amount;

        document.getElementById("message").innerText =
            "You withdrew $" + money + " successfully!";

    } else {

        document.getElementById("message").innerText =
            "Insufficient balance!";
    }
}
