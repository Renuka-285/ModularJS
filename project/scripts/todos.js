import navbar from "../components/navbar.js";
import footer from "../components/footer.js";
import { displayTodos } from "./displayTodos.js";

document.getElementById("navbar").innerHTML = navbar();
document.getElementById("footer").innerHTML = footer();

let loginStatus = localStorage.getItem("isLoggedIn");

if (!loginStatus) {
    alert("Please Login First!");
    window.location.href = "login.html";
}

async function fetchTodos() {
    let res = await fetch("https://jsonplaceholder.typicode.com/todos");
    let data = await res.json();

    displayTodos(data);
}

fetchTodos();
