import navbar from "../components/navbar.js";
import footer from "../components/footer.js";

document.getElementById("navbar").innerHTML = navbar();
document.getElementById("footer").innerHTML = footer();

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let savedUser = JSON.parse(localStorage.getItem("user"));

    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (savedUser && email === savedUser.email && pass === savedUser.password) {
        localStorage.setItem("isLoggedIn", true);
        alert("Login Successful!");
        window.location.href = "todos.html";
    } else {
        alert("Invalid Credentials");
    }
});
