
function updateCartCount() {

    let data = localStorage.getItem("cart");
    let cart = JSON.parse(data);

    if (cart == null) {
        cart = [];
    }

    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        count = count + Number(cart[i].quantity);
    }

    document.querySelector(".cart-count").innerText = count;
}








let signupBtn =
document.querySelector(".signup-btn");
let loginBtn =
document.querySelector(".login-btn");
let cartId =
document.querySelector(".cartId");
let profileIcon =
document.querySelector(".profileIcon");

// signupBtn.addEventListener("click",function()
// {
//     let userName = prompt("enter your name:");
//     let email = prompt("Enter your Email ID:");
//     let password = prompt("Enter your password:");

    
//     if (email && password && userName) {
        

//          let user = {
//         name: userName,
//         email: email,
//         password: password

//     };

//     console.log("js loaded");
//     console.log(document.querySelector(".signup-btn"));

//     localStorage.setItem("user",JSON.stringify(user));
//     alert("Account created successfully!");

//         cartId.style.display = "inline-flex";
    
//         profileIcon.style.display = "inline-block";
//         signupBtn.style.display = "none";
//         loginBtn.style.display = "none";

//     } else {
//         alert("Please enter valid details");
//     }
// });
let signupFormBox = document.querySelector("#signup-form");

signupBtn.addEventListener("click", function() {
    signupFormBox.style.display = "block";
});

document.querySelector("#close-signup").addEventListener("click", function() {
    signupFormBox.style.display = "none";
});

// let signupForm = document.querySelector("#signupForm");

// signupForm.addEventListener("submit", function(event) {
//     event.preventDefault();
let signupForm = document.querySelector("#signupForm");

let nameInput = document.querySelector("#signup-name");
let emailInput = document.querySelector("#signup-email");
let passwordInput = document.querySelector("#signup-password");

let nameError = document.querySelector("#name-error");
let emailError = document.querySelector("#email-error");
let passwordError = document.querySelector("#password-error");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let userName = nameInput.value.trim();
    let email = emailInput.value.trim();
    let password = passwordInput.value;

    nameError.innerText = "";
    emailError.innerText = "";
    passwordError.innerText = "";

    let isValid = true;
// NAME VALIDATION
    if(userName === ""){
        nameError.innerText = "Please enter your name";
         isValid = false;
    }
    //EMAIL VALIDATION
    if (email === "") {
    emailError.innerText = "Please enter your email";
     isValid = false;

}
else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailError.innerText = "Please enter a valid email address";
     isValid = false;
}
if (password === "") {
    passwordError.innerText = "Please enter your password";
     isValid = false;
}
else if (password.length < 8) {
    passwordError.innerText = "Password must be at least 8 characters";
     isValid = false;
}
else if (!/[A-Z]/.test(password)) {
    passwordError.innerText = "Password must contain one uppercase letter";
     isValid = false;
}
else if (!/[a-z]/.test(password)) {
    passwordError.innerText = "Password must contain one lowercase letter";
     isValid = false;
}
else if (!/[0-9]/.test(password)) {
    passwordError.innerText = "Password must contain one number";
     isValid = false;
}
if (isValid) {

    let user = {
        name: userName,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully!");

    signupFormBox.style.display = "none";

    cartId.style.display = "inline-flex";
    profileIcon.style.display = "inline-block";

    signupBtn.style.display = "none";
    loginBtn.style.display = "none";
}

});


let loginEmail = document.querySelector("#login-email");
let loginPassword = document.querySelector("#login-password");

let loginEmailError = document.querySelector("#login-email-error");
let loginPasswordError = document.querySelector("#login-password-error");
let loginError = document.querySelector("#login-error");
let loginFormBox = document.querySelector("#login-form");

// loginBtn.addEventListener("click", function() {
//     console.log("login button clicked!");
//     console.log(loginFormBox);
//     loginFormBox.style.display = "block";
// });
loginBtn.addEventListener("click", function() {
    console.log("Login button clicked!");

    loginFormBox.style.display = "block";
    loginFormBox.style.position = "fixed";
    loginFormBox.style.top = "50%";
    loginFormBox.style.left = "50%";
    loginFormBox.style.transform = "translate(-50%, -50%)";
    loginFormBox.style.zIndex = "10000";
    loginFormBox.style.background = "white";
});

document.querySelector("#close-login").addEventListener("click", function() {
    loginFormBox.style.display = "none";
});

let loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let email = loginEmail.value.trim();
let password = loginPassword.value;

loginEmailError.innerText = "";
loginPasswordError.innerText = "";
loginError.innerText = "";

let userData = localStorage.getItem("user");
let savedUser = JSON.parse(userData);

if (email === "") {
    loginEmailError.innerText = "Please enter your email";
}

if (password === "") {
    loginPasswordError.innerText = "Please enter your password";
}

if (email !== "" && password !== "") {

    if (savedUser === null) {
        loginError.innerText = "No account found. Please sign up first.";
    }
    // else if (email === savedUser.email && password === savedUser.password) {
    //     alert("Login successful!");
    // }
    else if (email === savedUser.email && password === savedUser.password) {

    alert("Login successful!");

    // Close login form
    loginFormBox.style.display = "none";

    // Show cart and profile
    cartId.style.display = "inline-flex";
    profileIcon.style.display = "inline-block";

    // Hide signup and login buttons
    signupBtn.style.display = "none";
    loginBtn.style.display = "none";
}
    else {
        loginError.innerText = "Incorrect email or password";
    }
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
            updateCartCount();
    });  
    
});