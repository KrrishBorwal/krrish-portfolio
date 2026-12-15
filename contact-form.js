// ===== CONTACT MODAL: open / close =====
function openContactModal() {
  const modal = document.getElementById("contact-modal");
  const card = document.getElementById("contact-modal-card");
  if (!modal) return;
  modal.classList.remove("opacity-0", "pointer-events-none");
  card.classList.remove("scale-95");
  document.body.style.overflow = "hidden";
}

function closeContactModal() {
  const modal = document.getElementById("contact-modal");
  const card = document.getElementById("contact-modal-card");
  if (!modal) return;
  modal.classList.add("opacity-0", "pointer-events-none");
  card.classList.add("scale-95");
  document.body.style.overflow = "";
}

// Close with Esc key or by clicking the dark background
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeContactModal();
});

document.addEventListener("click", (e) => {
  const modal = document.getElementById("contact-modal");
  if (modal && e.target === modal) closeContactModal();
});

// ===== CONTACT FORM: submit to Web3Forms =====
async function submitContactForm(e) {
  e.preventDefault();

  const form = document.getElementById("contact-form");
  const btn = document.getElementById("contact-submit");
  const status = document.getElementById("contact-status");

  btn.disabled = true;
  btn.textContent = "SENDING...";
  status.className = "text-sm text-center text-neutral-500";
  status.textContent = "";

  const service = document.getElementById("contact-service").value;

  const payload = {
    access_key: "2bb984ce-6959-40cf-a475-1a1db643ba10",
    subject: "New portfolio enquiry: " + service,
    from_name: "Portfolio Website",
    name: document.getElementById("contact-name").value,
    email: document.getElementById("contact-email").value,
    service: service,
    message: document.getElementById("contact-message").value,
    botcheck: document.getElementById("contact-botcheck").checked
  };

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (data.success) {
      status.className = "text-sm text-center text-green-600";
      status.textContent = "Message sent! I'll get back to you soon.";
      form.reset();
      setTimeout(() => {
        closeContactModal();
        status.textContent = "";
      }, 1800);
    } else {
      status.className = "text-sm text-center text-red-600";
      status.textContent = data.message || "Something went wrong. Please try again.";
    }
  } catch (err) {
    status.className = "text-sm text-center text-red-600";
    status.textContent = "Network error. Please check your connection and try again.";
  }

  btn.disabled = false;
  btn.textContent = "SEND MESSAGE";
}