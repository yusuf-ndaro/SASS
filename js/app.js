
const loginForm = document.getElementById("loginForm");
const loginCard = document.querySelector(".login-card");
const dashboard = document.getElementById("dashboard");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("users.json");

        if (!response.ok) {
            throw new Error("Could not load users.");
        }

        const data = await response.json();

        const user = data.users.find(function(account) {
            return account.email === email &&
                   account.password === password;
        });

        if (user) {
            loginCard.hidden = true;
            dashboard.hidden = false;

            document.getElementById("welcomeMessage").textContent =
                "Welcome, " + user.name;

            document.getElementById("userRole").textContent =
                "Your role: " + user.role;

        } else {
            message.textContent = "Incorrect email or password.";
            message.style.color = "red";
        }

    } catch (error) {
        message.textContent =
            "Unable to connect. Please run the project using a local server.";
        message.style.color = "red";
    }
});

document.getElementById("logoutBtn").addEventListener("click", function() {
    dashboard.hidden = true;
    loginCard.hidden = false;
    loginForm.reset();
    message.textContent = "";
});
