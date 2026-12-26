document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registerForm");
    const messageEl = document.getElementById("registerMessage");

    if (!form || !messageEl) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        messageEl.className = "message";
        messageEl.textContent = "";

        if (fullName.length < 2) {
            messageEl.textContent = "Please enter your full name.";
            messageEl.classList.add("error");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            messageEl.textContent = "Please enter a valid email address.";
            messageEl.classList.add("error");
            return;
        }

        if (password.length < 6) {
            messageEl.textContent = "Password must be at least 6 characters long.";
            messageEl.classList.add("error");
            return;
        }

        if (password !== confirmPassword) {
            messageEl.textContent = "Passwords do not match.";
            messageEl.classList.add("error");
            return;
        }

        const users = JSON.parse(localStorage.getItem("coral_users") || "[]");
        const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());

        if (exists) {
            messageEl.textContent = "An account with this email already exists.";
            messageEl.classList.add("error");
            return;
        }

        users.push({ fullName, email, password });
        localStorage.setItem("coral_users", JSON.stringify(users));

        messageEl.textContent = "Account created successfully! Redirecting to login...";
        messageEl.classList.add("success");
        form.reset();

        setTimeout(() => {
            window.location.href = "Login.html";
        }, 1500);
    });
});