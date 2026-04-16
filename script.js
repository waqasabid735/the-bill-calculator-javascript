function calculateTotal() {
    // Get input values
    let burgers = document.getElementById("burgers").value;
    let fries = document.getElementById("fries").value;

    // Convert to numbers
    burgers = Number(burgers);
    fries = Number(fries);

    // Error message element
    const errorMessage = document.getElementById("errorMessage");
    const bill = document.getElementById("bill");

    // Reset previous messages
    errorMessage.style.display = "none";
    bill.innerHTML = "";

    // Validate inputs
    if (isNaN(burgers) || isNaN(fries)) {
        errorMessage.innerHTML = "Please enter numeric values only!";
        errorMessage.style.display = "block";
        return;
    }
    if (burgers < 0 || fries < 0) {
        errorMessage.innerHTML = "Please enter positive numbers only!";
        errorMessage.style.display = "block";
        return;
    }

    // Prices
    const burgerPrice = 500;
    const friesPrice = 200;

    // Calculate total
    const total = (burgers * burgerPrice) + (fries * friesPrice);

    // Display bill
    bill.innerHTML = `Your total bill is Rs. ${total}`;
}