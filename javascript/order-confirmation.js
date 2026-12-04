// let data = localStorage.getItem("order");

// let order = JSON.parse(data);

// console.log(order);
// let details = document.querySelector("#order-details");

// if(!order|| !order.customer|| !Array.isArray(order.items)){
//     details.innerHTML = "<h3>No order found!</h3>";

// } else{

// details.innerHTML =
//     "<p>Thank you, " + order.customer.name + "!</p>" +
//     "<p>Payment Method: " + order.payment + "</p>" +
//     "<h3>Ordered Items:</h3>";

//     let total = 0;

// order.items.forEach(function(item) {

//     total = total + Number(item.price) * Number(item.quantity);

//     details.innerHTML +=
//         "<p>" +
//         item.name +
//         " x " +
//         item.quantity +
//         "</p>";

// });

// details.innerHTML +=
//     "<h3>Total: ₹" + total + "</h3>";



    
let data = localStorage.getItem("order");
let order = JSON.parse(data);

let details = document.querySelector("#order-details");

// Check whether an order exists
if (!order || !order.customer || !Array.isArray(order.items)) {
    details.innerHTML = "<h3>No order found!</h3>";
} else {

    details.innerHTML =
        "<h2>Thank you, " + order.customer.name + "!</h2>" +
        "<p>Your order has been confirmed.</p>" +
            "<p>Order ID: " + order.orderId + "</p>" +

        "<h3>Delivery Details</h3>" +
        "<p>Address: " + order.customer.address + "</p>" +
        "<p>City: " + order.customer.city + "</p>" +
        "<p>Pincode: " + order.customer.pincode + "</p>" +

        "<p>Payment Method: " + order.payment + "</p>" +
        "<h3>Ordered Items:</h3>";

    let subtotal = 0;

    order.items.forEach(function(item) {

        // Remove ₹ symbol before converting price into a number
        let price = Number(
            String(item.price).replace(/[^\d.]/g, "")
        );

        let quantity = Number(item.quantity);

        let itemTotal = price * quantity;

        subtotal = subtotal + itemTotal;

        details.innerHTML +=
            "<p>" +
            item.name +
            " x " +
            quantity +
            " = ₹" +
            itemTotal +
            "</p>";
    });

    let deliveryFee = 40;
    let finalTotal = subtotal + deliveryFee;

    details.innerHTML +=
        "<hr>" +
        "<p>Subtotal: ₹" + subtotal + "</p>" +
        "<p>Delivery Fee: ₹" + deliveryFee + "</p>" +
        "<h3>Grand Total: ₹" + finalTotal + "</h3>";
}
