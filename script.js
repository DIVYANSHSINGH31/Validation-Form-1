// submit event listener for the form iska mat
// submit function ko call krne ke liye form submit hone par ye
// addEventListener ka use krte hain? ye 
// "signup form kya ha "
// user ka anadar konsa code run hoga jab form submit hoga  ? iska
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let fullname = document.getElementById("fullname").value.trim();
  let lastname = document.getElementById("lastname").value.trim();
  let email = document.getElementById("email").value.trim();
  let username = document.getElementById("username").value.trim();
  let dob = document.getElementById("dob").value;
  let phone = document.getElementById("phone").value.trim();
  let gender = document.getElementById("gender").value;
  let address = document.getElementById("address").value.trim();
  let password = document.getElementById("password").value.trim();
  let message = document.getElementById("message");

  message.style.color = "red";
  message.innerText = "";

  // Validation
  if (
    fullname === "" ||
    lastname === "" ||
    email === "" ||
    username === "" ||
    dob === "" ||
    phone === "" ||
    gender === "" ||
    address === "" ||
    password === ""
  ) {
    message.innerText = "All fields are required.";
    return;
  }

  // Email validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    message.innerText = "Enter a valid email address.";
    return;
  }

  let phonePattern = /^[0-9]{10}$/;
  if (!phone.match(phonePattern)) {
    message.innerText = "Phone number must be 10 digits.";
    return;
  }

  if (password.length < 6) {
    message.innerText = "Password must be at least 6 characters.";
    return;
  }

  // Create user object
  let userData = {
    "fullname": fullname,
    "lastname": lastname,
    "email": email,
    "username": username,
    "dob": dob,
    "phone": phone,
    "gender": gender,
    "address": address,
    "password": password
  };

  console.log(userData);

  // Get old data from localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check duplicate email or username
  let userExists = users.some(user => user.email === email || user.username === username);

  if (userExists) {
    message.innerText = "Email or Username already exists.";
    return;
  }

  // Save new user
  users.push(userData);
  localStorage.setItem("users", JSON.stringify(users));

  // success message
  message.style.color = "green";
  message.innerText = "Signup successful! Data saved in localStorage.";

  // Reset form fields
  document.getElementById("signupForm").reset();
});

// //document.getElementById("email"). ye e
// //
// // Adding onfocus to email input field
// document.getElementById("email").addEventListener("focus", function () {
//   let message = document.getElementById("message");
//   message.style.color = "blue"; // Optional: You can change the color when the input is focused
//   message.innerText = "Please enter your email address.";

//   //document.getElementById("full name").value = "iska matlab 
// document .getElementById("full name").addEventListener("focus")

// Adding onfocus to email input field


document.getElementById("email").addEventListener("focus", function () {
  let message = document.getElementById("message");
  message.style.color = "blue"; // Optional: You can change the color when the input is focused
  message.innerText = "Please enter your email address.";
});

// Adding onfocus to full name input field
document.getElementById("full name").addEventListener("focus", function () {
  let message = document.getElementById("message");
  message.style.color = "green"; // Optional: Change the color when this input is focused
  message.innerText = "Please enter your full name.";
});