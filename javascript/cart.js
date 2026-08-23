let data = localStorage.getItem("cart");
let cart = JSON.parse(data);

if(cart==null) {
    cart = [];
}
if(cart.length>0){
console.log(cart);
console.log(cart[0]);
console.log(cart[0].price);
console.log(typeof cart[0].price)};

let cartItems= document.querySelector(".cart-items");
console.log(cart);

let total=0;
for(let i=0; i<cart.length; i++ ) {
    let item = `
<div class="cart-item">

    <img src="${cart[i].image}" class="cart-image">

    <div class="cart-details">

        <h3>${cart[i].name}</h3>

        <p>Price: ${cart[i].price}</p>

        <p>Size: ${cart[i].size}</p>

        <div class="quantity-box">
            <span>Quantity</span>

            <div class="quantity-controls">
                <button class="minus-btn" data-id="${cart[i].id}">-</button>
                <span>${cart[i].quantity}</span>
                <button class="plus-btn" data-id="${cart[i].id}">+</button>
            </div>
        </div>

        <button class="remove-btn" data-id="${cart[i].id}">
            Remove
        </button>

    </div>

</div>
`;
cartItems.innerHTML += item;
    total+=Number(cart[i].price.replace("₹", "")) * Number(cart[i].quantity);
}
let deliveryFee = 40;

document.querySelector("#subtotal").innerHTML = total;
document.querySelector("#total").innerHTML = total + deliveryFee;

let removeButtons = document.querySelectorAll(".remove-btn");
for(let i = 0; i<removeButtons.length; i++) {
    removeButtons[i].addEventListener("click", function() {

        console.log("Remove button clicked");

let id = this.dataset.id;
let cart = JSON.parse(localStorage.getItem("cart"));

cart = cart.filter(function(item){
    return item.id !=id;
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();

    });
}

let plusButtons=document.querySelectorAll(".plus-btn");

for(let i=0;i<plusButtons.length; i++){

    plusButtons[i].addEventListener("click",function(){
        let id= this.dataset.id;

        let cart=JSON.parse(localStorage.getItem("cart"));
        for (let j = 0; j < cart.length; j++) {

    if (cart[j].id == id) {

        cart[j].quantity = Number(cart[j].quantity) + 1;

        break;

    }



}

localStorage.setItem("cart", JSON.stringify(cart));
location.reload();

    });
}

let minusButtons=document.querySelectorAll(".minus-btn");
for(let i=0;i<minusButtons.length;i++){
    minusButtons[i].addEventListener("click",function(){
       let id=this.dataset.id; 
       let cart=JSON.parse(localStorage.getItem("cart"));
       for(let j=0; j< cart.length; j++) {
        
                if(cart[j].id == id && Number(cart[j].quantity) > 1) {
           cart[j].quantity = Number(cart[j].quantity) -1;

           break;
        }
       }

       localStorage.setItem("cart", JSON.stringify(cart));
       location.reload();

    });
}