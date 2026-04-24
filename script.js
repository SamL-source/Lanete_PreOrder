// COOKIE FUNCTIONS
function setCookie(name, value, maxAge) {
    // save cookie
    document.cookie = name + "=" + value + "; max-age=" + maxAge + "; path=/";
}

function getCookie(name) {
    // split cookies
    let cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
        let c = cookies[i];

        // remove space
        if (c.charAt(0) === " ") {
            c = c.substring(1);
        }

        let parts = c.split("=");

        // return value
        if (parts[0] === name) {
            return parts[1];
        }
    }

    return "";
}

function deleteCookie(name) {
    // delete cookie
    document.cookie = name + "=; max-age=0; path=/";
}


// VALIDATE FORM
function validateForm() {

    let name = document.getElementById("name").value.trim();
    let variant = document.getElementById("variant").value;
    let quantity = document.getElementById("quantity").value;
    let pickup = document.getElementById("pickup").value;
    let address = document.getElementById("address").value.trim();
    let terms = document.getElementById("terms").checked;

    let errorMsg = "";

    if (name === "") {
        errorMsg += "Name is required.<br>";
    }

    if (variant === "") {
        errorMsg += "Product is required.<br>";
    }

    if (quantity === "" || Number(quantity) <= 0) {
        errorMsg += "Quantity must be greater than 0.<br>";
    }

    if (pickup === "") {
        errorMsg += "Pickup method is required.<br>";
    }

    if (pickup === "Delivery" && address === "") {
        errorMsg += "Address is required for delivery.<br>";
    }

    if (!terms) {
        errorMsg += "You must accept the terms.<br>";
    }

    if (errorMsg !== "") {
        document.getElementById("errorMsg").innerHTML = errorMsg;
        return false;
    }

    return true;
}


// MAIN SUBMIT
function handleOrder() {

    // clear old errors
    document.getElementById("errorMsg").innerHTML = "";

    // stop if invalid
    if (!validateForm()) {
        return false;
    }

    // get inputs
    let name = document.getElementById("name").value.trim();
    let dropdown = document.getElementById("variant");

    //This part ensures that what is stored here is the text of the option
    let price = dropdown.value;
    let productName = dropdown.options[dropdown.selectedIndex].text; 

    let quantity = document.getElementById("quantity").value;
    let pickup = document.getElementById("pickup").value;
    let address = document.getElementById("address").value.trim();

    // compute total
    let total = Number(price) * Number(quantity);

    // save name in cookie
    setCookie("customerName", name, 2592000); //Expires in one month

    // save order in localStorage
    localStorage.setItem("product", productName);
    localStorage.setItem("price", price);
    localStorage.setItem("quantity", quantity);
    localStorage.setItem("pickup", pickup);
    localStorage.setItem("address", address);
    localStorage.setItem("total", total);

    // go to summary page
    window.location.href = "summary.html";

    return false;
}


// LOAD PREVIOUS ORDER
function loadPreviousOrder() {

    let name = getCookie("customerName");
    let product = localStorage.getItem("price");
    let quantity = localStorage.getItem("quantity");
    let pickup = localStorage.getItem("pickup");
    let address = localStorage.getItem("address");

    // if no saved data
    if (name === "" && product === null) {
        document.getElementById("errorMsg").innerHTML = "No previous order data";
        return;
    }

    // fill form
    document.getElementById("name").value = name;
    document.getElementById("variant").value = product;
    document.getElementById("quantity").value = quantity;
    document.getElementById("pickup").value = pickup;
    document.getElementById("address").value = address;
}


// SUMMARY PAGE
if (document.getElementById("showName")) {

    document.getElementById("showName").innerHTML =
        getCookie("customerName");

    document.getElementById("showVariant").innerHTML =
        localStorage.getItem("product");

    document.getElementById("showQuantity").innerHTML =
        localStorage.getItem("quantity");

    document.getElementById("showPickup").innerHTML =
        localStorage.getItem("pickup");

    document.getElementById("showAddress").innerHTML =
        localStorage.getItem("address");

    document.getElementById("showTotal").innerHTML =
        localStorage.getItem("total");
}