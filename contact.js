// Backend API URL (change to your deployed URL in production)
const API_URL = "http://localhost:5000";

const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

if (form) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill name, email and message.";
      statusEl.style.color = "#c00";
      return;
    }

    statusEl.textContent = "Sending...";
    statusEl.style.color = "#666";

    try {
      const res = await fetch(API_URL + "/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      statusEl.textContent = data.msg || (data.success ? "Message sent!" : "Something went wrong.");
      statusEl.style.color = data.success ? "green" : "#c00";

      if (data.success) form.reset();
    } catch (err) {
      statusEl.textContent = "Network error. Is the backend running at " + API_URL + "?";
      statusEl.style.color = "#c00";
    }
  });
}

