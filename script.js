// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after selecting a navigation link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.textContent = "☰";
  });
});

// Filter the course cards
const courseFilter = document.getElementById("courseFilter");
const courseCards = document.querySelectorAll(".course-card");
const emptyMessage = document.getElementById("emptyMessage");

courseFilter.addEventListener("change", () => {
  let visibleCount = 0;
  courseCards.forEach((card) => {
    const shouldShow = courseFilter.value === "all" || card.dataset.category === courseFilter.value;
    card.hidden = !shouldShow;
    if (shouldShow) visibleCount++;
  });
  emptyMessage.hidden = visibleCount !== 0;
});

// Demo enrollment interaction
document.querySelectorAll(".enroll-button").forEach((button) => {
  button.addEventListener("click", () => {
    alert("You selected: " + button.dataset.course + ". Enrollment is a demo in this student project.");
  });
});

// Demo contact form interaction (no data is sent to a server)
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const studentName = document.getElementById("name").value.trim();
  formMessage.textContent = "Thank you, " + studentName + "! Your demo message has been received.";
  contactForm.reset();
});
