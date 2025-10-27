var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var signUpBtn = document.getElementById("signUpBtn");

var allUsers = JSON.parse(localStorage.getItem("users")) || [];

if (signUpBtn != null) {
  signUpBtn.addEventListener("click", function (e) {
    e.preventDefault();
    var user = {
      name: nameInput.value,
      email: emailInput.value,
      password: passwordInput.value,
    };

    document.getElementById("errorMsg").innerText = "";

    if (user.name === "" || user.email === "" || user.password === "") {
      document.getElementById("errorMsg").innerText =
        "Please fill in all fields.";
      return;
    }
    if (!emailValidation()) {
      return;
    }

    var emailExistance = allUsers.some(function (existingUser) {
      return existingUser.email === user.email;
    });
    if (emailExistance) {
      document.getElementById("errorMsg").innerText =
        "Email already exists! Please use a different email.";
      return;
    }

    allUsers.push(user);
    localStorage.setItem("users", JSON.stringify(allUsers));

    clearInputs();
  });
}

function emailValidation() {
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var userEmail = emailInput.value;
  if (emailRegex.test(userEmail) === true) {
    console.log("valid email");
    return true;
  } else {
    console.log("invalid email");
    document.getElementById("errorMsg").innerText =
      "Enter a valid email address.";
    return false;
  }
}

function clearInputs() {
  nameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
}

var loginEmailInput = document.getElementById("loginEmail");
var loginPasswordInput = document.getElementById("loginPassword");
var loginBtn = document.getElementById("loginBtn");

if (loginBtn != null) {
  loginBtn.addEventListener("click", function (e) {
    e.preventDefault();

    var loginEmail = loginEmailInput.value;
    var loginPassword = loginPasswordInput.value;

    document.getElementById("errorMsg").innerText = "";
    if (loginEmail === "" || loginPassword === "") {
      document.getElementById("errorMsg").innerText =
        "All fields are required.";
      return;
    }
    var allUsers = JSON.parse(localStorage.getItem("users")) || [];

    var findUser = allUsers.find(function (user) {
      if (user.email === loginEmail && user.password === loginPassword) {
        return true;
      } else {
        return false;
      }
    });

    if (findUser) {
      localStorage.setItem("currentUser", JSON.stringify(findUser));
      window.location.href = "home.html";
    } else {
      document.getElementById("errorMsg").innerText =
        "Incorrect email or password.";
    }
  });
}

function homePage() {
  var currentUser = JSON.parse(localStorage.getItem("currentUser"));
  var pageWrap = document.querySelector(".page-wrap");
  if (currentUser) {
    var box = `
      <div class="welcome-card">
        <h1 class="welcome-text">Welcome ${currentUser.name}</h1>
      </div>`;
    pageWrap.innerHTML = box;
  } else {
    window.location.href = "login.html";
  }
}

var logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn != null) {
  logoutBtn.addEventListener("click", function (e) {
    e.preventDefault();
    logout();
  });
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
