let data = localStorage.getItem("order");

let order = JSON.parse(data);

console.log(order);
let details = document.querySelector("#order-details");

details.innerHTML =
    "<p>Thank you, " + order.customer.name + "!</p>" +
    "<p>Payment Method: " + order.payment + "</p>" +
    "<h3>Ordered Items:</h3>";

    let total = 0;

order.items.forEach(function(item) {

    total = total + Number(item.price) * Number(item.quantity);

    details.innerHTML +=
        "<p>" +
        item.name +
        " x " +
        item.quantity +
        "</p>";

});

details.innerHTML +=
    "<h3>Total: ₹" + total + "</h3>";



    