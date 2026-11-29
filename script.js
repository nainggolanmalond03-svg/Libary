// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => nav.classList.remove("open"))
);

// Contact form (demo only, doesn't send anywhere yet)
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("form-status").textContent = "Thanks! We'll get back to you soon.";
  e.target.reset();
});

document.querySelectorAll('.pricing-card[data-plan]').forEach(card => {
    card.addEventListener('click', () => {
      // Don't interrupt if the user was highlighting text to copy
      if (window.getSelection().toString().trim().length > 0) return;

      const selectedPlan = card.getAttribute('data-plan');
      const contactSection = document.getElementById('contact');
      const messageBox = document.getElementById('message') || document.querySelector('#contact textarea');

      if (messageBox) {
        messageBox.value = `Hi! I'm interested in the ${selectedPlan} plan.\n\nBusiness name: \nWebsite URL: `;
        messageBox.focus();
      }

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });