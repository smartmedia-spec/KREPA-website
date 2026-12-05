// KREPA website interactions.
// IMPORTANT: Set the official contact email below before publishing.
const KREPA_EMAIL = "REPLACE-WITH-OFFICIAL-EMAIL@example.com";

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

function prepareEmail(form, subjectBuilder, bodyBuilder) {
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (KREPA_EMAIL.startsWith("REPLACE-")) {
      status.textContent = "The form is ready, but the founding team email has not been configured. Please add the official email in script.js before publishing.";
      status.style.color = "#9a5c12";
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const subject = encodeURIComponent(subjectBuilder(data));
    const body = encodeURIComponent(bodyBuilder(data));
    window.location.href = `mailto:${KREPA_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = "Your email application should open with the message prepared. Review it and send it from your email application.";
  });
}

prepareEmail(
  document.getElementById("membership-form"),
  data => `KREPA membership interest – ${data.fullName}`,
  data => [
    "KREPA MEMBERSHIP EXPRESSION OF INTEREST",
    "",
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    `County: ${data.county || "Not provided"}`,
    `Membership interest: ${data.category}`,
    "",
    "Robotics interests / contribution:",
    data.interests || "Not provided",
    "",
    "Consent to be contacted: Yes"
  ].join("\n")
);

prepareEmail(
  document.getElementById("contact-form"),
  data => `KREPA enquiry – ${data.subject}`,
  data => [
    "KREPA WEBSITE ENQUIRY",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Enquiry type: ${data.subject}`,
    "",
    "Message:",
    data.message
  ].join("\n")
);
