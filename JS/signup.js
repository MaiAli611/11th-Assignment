var nameInput = document.querySelector(".nameInput");
var emailInput = document.querySelector(".emailInput");
var passwordInput = document.querySelector(".passwordInput");
var signUpBtn = document.querySelector(".signUpBtn");

var users = JSON.parse(localStorage.getItem("usersList")) || [];

signUpBtn.addEventListener("click", function () {
  var name = nameInput.value.trim();
  var email = emailInput.value.trim();
  var password = passwordInput.value;
  var nameRegex = /^[A-Za-z\s]{3,}$/; 
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
  var passwordRegex = /^.{6,}$/; 

  if (name == "" || email == "" || password == "") {
    alert("Please fill all fields");
    return;
  }

  if (!nameRegex.test(name)) {
    alert("Name must be at least 3 letters (only alphabets)");
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Enter a valid email");
    return;
  }

  if (!passwordRegex.test(password)) {
    alert("Password must be at least 6 characters");
    return;
  }

  var emailFound = false;
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      emailFound = true;
     
    }
  }

  if (emailFound) {
    alert("Email already exists!");
  } else {
    users.push({ name: name, email: email, password: password });
    localStorage.setItem("usersList", JSON.stringify(users));
    localStorage.setItem("user",name);
    alert("Sign up succeeded!");
    window.location.href = "home.html";
  }
});
