var emailInput = document.querySelector(".emailInput");
var passwordInput = document.querySelector(".passwordInput");
var signUpBtn = document.querySelector(".signUpBtn");
var users = JSON.parse(localStorage.getItem("usersList")) || [];

signUpBtn.addEventListener("click", function () {
  var email = emailInput.value.trim();
  var password = passwordInput.value;
 
  if (email == "" || password == "") {
    alert("Please fill all fields");
    return;
  }

 var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Enter a valid email");
    return;
  }
  
 var passwordRegex = /^.{6,}$/;
  if (!passwordRegex.test(password)) {
    alert("Password must be at least 6 characters");
    return;
  }

var emailFound = false;
var userName = "";

for (var i = 0; i < users.length; i++) {
  if (users[i].email === email && users[i].password === password) {
    emailFound = true;
    userName = users[i].name;
    break;
  }
}
if (emailFound) {
  alert("Sign in succeeded!");
  localStorage.setItem("user", userName);
  window.location.href = "home.html";
}else {
  alert("Don't have an account please sign up");
}
})