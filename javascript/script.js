let signupBtn =
document.querySelector(".signup-btn");
let loginBtn =
document.querySelector(".login-btn");
let cartId =
document.querySelector(".cartId");
let profileIcon =
document.querySelector(".profileIcon");

signupBtn.addEventListener("click",function()
{
    let userName = prompt("enter your name:");
    let email = prompt("Enter your Email ID:");
    let password = prompt("Enter your password:");

    
    if (email && password && userName) {
        

         let user = {
        name: userName,
        email: email,
        password: password

    };

    console.log("js loaded");
    console.log(document.querySelector(".signup-btn"));

    localStorage.setItem("user",JSON.stringify(user));
    alert("Account created successfully!");

        cartId.style.display = "inline-block";
    
        profileIcon.style.display = "inline-block";
        signupBtn.style.display = "none";
        loginBtn.style.display = "none";

    } else {
        alert("Please enter valid details");
    }
});

profileIcon.addEventListener("click",function (){
    let data = 
    localStorage.getItem("user");
    let user = JSON.parse(data);
    document.querySelector(".name").innerText = "Name: "
    + user.name;
    document.querySelector(".email").innerText = "Email: "
    +user.email;
    document.querySelector(".profileBox").style.display =
    "block";
});
document.addEventListener("click", function(event){
  
    if(
      !profileIcon.contains(event.target) &&
      !document.querySelector(".profileBox").contains(event.target) 
    ){
        document.querySelector(".profileBox").style.display = "none";
    }
});

let searchInput =
document.querySelector("#search-input");
console.log(searchInput);
let foodBoxes =
document.querySelectorAll(".box");
console.log("js loaded");
console.log(searchInput);
console.log(foodBoxes);

searchInput.addEventListener("keyup",function() {
    console.log("trying works");
    let searchText =
    searchInput.value.toLowerCase();

    foodBoxes.forEach(function(box) {
        let foodName =
        box.querySelector("h2").innerText.toLowerCase();
        if
        (foodName.includes(searchText)) {
            box.style.display = "block";

        } else {
            box.style.display = "none";
        }

    });
});

  let cartBtns = document.querySelectorAll(".cart-btn");
cartBtns.forEach(function(button){
button.addEventListener("click",function() {
    console.log ("  Add to cart button clicked");
    let foodBox= button.closest(".box");
    let clickedFoodId= foodBox.dataset.id;
   let  foodName= foodBox.querySelector("h2").innerText;
   let foodPrice= foodBox.querySelector(".price").innerText.replace("₹", "");
   let foodSize= foodBox.querySelector(".size").value;
   let foodQuantity= Number(foodBox.querySelector(".quantity").value);
   console.log("selected size:",foodSize);
   console.log("selected quantity:",foodQuantity);
   let foodImage = foodBox.querySelector("img").getAttribute("src");
   console.log(foodImage);
    
    let data = localStorage.getItem("cart");
let cart= JSON.parse(data);
 if (cart==null){
        cart=[];
 }
 let found= false;

for(let i =0; i<cart.length; i++){
        if(cart[i].id== clickedFoodId){
            cart[i].quantity =Number(cart[i].quantity) + foodQuantity;

            found= true;
            break;
        }

    
    }
    if(found==false){
            let newFood = {
                id:clickedFoodId,
                name:foodName,
                price:foodPrice,
                size:foodSize,
                quantity:foodQuantity,
                image:foodImage
            };
            cart.push(newFood);
        }
            localStorage.setItem("cart",JSON.stringify(cart));
            console.log(cart);
    });  
    
});