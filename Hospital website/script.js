window.onload = function () {
    const username = localStorage.getItem("username");

    if (username) {
        document.getElementById("welcomeBox").style.display = "block";
        document.getElementById("welcomeMsg").textContent = `Welcome, ${username}`;
        document.getElementById("loginForm").style.display = "none";
    }
};

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("errorMsg");

    errorMsg.textContent = "";

    if (name.length < 3) {
        errorMsg.textContent = "Please enter a valid full name.";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        errorMsg.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorMsg.textContent = "Please enter a valid email address.";
        return;
    }

    if (password.length < 6) {
        errorMsg.textContent = "Password must be at least 6 characters.";
        return;
    }

    localStorage.setItem("username", name.split(" ")[0]);
    location.reload();
});

// Logout logic
document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.clear();
    location.reload();
});
