  var user=localStorage.getItem("user");

if (user){
    document.querySelector(".msg").innerHTML= `<p class="msg"> Welcome <span>${user}</span></p>`;
}

var user = localStorage.getItem("user");

if (user) {
  document.querySelector(".msg").innerHTML = `<p>Welcome <span>${user}</span></p>`
}


var logOut = document.querySelector(".logOut");

logOut.addEventListener("click", function () {
  localStorage.removeItem("user")
  window.location.href = "index.html"; 
});