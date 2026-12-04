

console.log("checkout.js loaded");
const form = document.querySelector("#checkout-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();
    let name = document.querySelector("#name").value;
    let phone=document.querySelector("#phone").value;
    let email=document.querySelector("#email").value;
    let address=document.querySelector("#address").value
    let city=document.querySelector("#city").value;
    let pincode=document.querySelector("#pincode").value;
    console.log("name");
    console.log("phone");
    console.log("email");
    console.log("address");
    console.log("city");
    console.log("pincode");

    if(name==""){
        alert("please enter your name");
        return;
    }
    if(phone==""){
        alert("please enter your phone number");
        return;
    }

    if(email==""){
        alert("please enter your email");
        return;
    }
    if (address==""){
        alert("please enter your address");
        return;
    }
    if(city==""){
        alert("please enter your city");
        return;
    }
    if(pincode==""){
        alert("please enter your pincode number");     
        return;
    }

    let payment=document.querySelector('input[name="payment"]:checked');

    if(payment==null){
        alert("please select a payment method");
        return;
    }
    console.log("payment:", payment.value);

    // let cart=JSON.parse(localStorage.getItem("cart"));
    // console.log("cart:",cart);
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {
    alert("Your cart is empty! Please add food items first.");
    return;
}

    let order = {
        orderId: "FC-" + Date.now(),
    customer: {
        name: name,
        phone: phone,
        email: email,
        address: address,
        city: city,
        pincode: pincode
    },

    payment: payment.value,

    items: cart
};

console.log("Order:", order);
localStorage.setItem("order", JSON.stringify(order));
console.log("Order saved");

localStorage.removeItem("cart");

console.log("Cart cleared");
window.location.href = "order-confirmation.html";


    console.log("Place Order clicked");

});