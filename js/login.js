document.addEventListener("DOMContentLoaded", () => {
    const savedUser = localStorage.getItem("coral_remember_user");
    if (!savedUser) return;

    try {
        const { username, email, role } = JSON.parse(savedUser);
        document.getElementById("username").value = username || "";
        document.getElementById("email").value = email || "";
        document.getElementById("role").value = role || "";
        document.getElementById("remember").checked = true;
    } catch (e) {
        localStorage.removeItem("coral_remember_user");
    }
});

function validateLogin(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const role = document.getElementById("role").value;
    const remember = document.getElementById("remember").checked;

    if (!username) {
        alert("Please enter your name.");
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    if (!role) {
        alert("Please select a role.");
        return false;
    }

    if (remember) {
        localStorage.setItem(
            "coral_remember_user",
            JSON.stringify({ username, email, role })
        );
    } else {
        localStorage.removeItem("coral_remember_user");
    }

    alert(`Welcome, ${username} (${role})!`);
    window.location.href = "index.html";
    return true;
}