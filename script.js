// Selecting HTML Elements
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const showLogin = document.getElementById("showLogin");
const showRegister = document.getElementById("showRegister");

const message = document.getElementById("message");



// Switch to Login Form
showLogin.addEventListener("click", function(event) {

    event.preventDefault();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    message.textContent = "";

});



// Switch to Registration Form
showRegister.addEventListener("click", function(event) {

    event.preventDefault();

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    message.textContent = "";

});



// Registration Functionality
registerForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Passwords do not match!";
        return;
    }

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/register",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: fullname,
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
        throw new Error(data.detail || "Registration failed");
        }

    message.style.color = "green";
    message.textContent = "Registration successful!";

    registerForm.reset();

    } catch (error) {

    message.style.color = "red";
    message.textContent = error.message;

    }

});



// Login Functionality
loginForm.addEventListener("submit", async function(event) {

event.preventDefault();

const email = document.getElementById("loginEmail").value;
const password = document.getElementById("loginPassword").value;

try {

const response = await fetch(
"http://127.0.0.1:8000/login",
{
method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
email: email,
password: password
})
}
);

const data = await response.json();

if (!response.ok) {
throw new Error(data.detail || "Login failed");
}

message.style.color = "green";
message.textContent = "Login successful! Welcome ";

loginForm.reset();

console.log("Logged in user:", data);

} catch (error) {

message.style.color = "red";
message.textContent = error.message;

}

});
