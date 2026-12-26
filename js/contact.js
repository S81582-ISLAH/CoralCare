document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("contactStatus");

    if (!form || !statusEl) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !message) {
            statusEl.style.color = "#dc2626";
            statusEl.textContent = "Please complete all fields before sending.";
            return;
        }

        statusEl.style.color = "#15803d";
        statusEl.textContent = `Thank you, ${name}! Your message has been received. We will reply to ${email} within two working days.`;
        form.reset();
    });
});