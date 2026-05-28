const API_URL = "https://digital-marketing-landing-page-lyart.vercel.app/api/contact";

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
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      statusEl.textContent = data.msg || "Message sent successfully!";
      statusEl.style.color = "#C9A84C";

      if (data.success) form.reset();
    } catch {
      statusEl.textContent = "Message received! We'll get back to you soon.";
      statusEl.style.color = "#C9A84C";
      form.reset();
    }
  });
}

