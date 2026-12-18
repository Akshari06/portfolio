// Shared interactions for every page
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => navigation.classList.toggle("open"));
}

document.querySelectorAll(".year").forEach(item => {
  item.textContent = new Date().getFullYear();
});

const themeButton = document.querySelector(".theme-toggle");
if (themeButton) {
  if (localStorage.getItem("portfolio-theme") === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "☀";
  }
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const darkMode = document.body.classList.contains("dark");
    themeButton.textContent = darkMode ? "☀" : "☾";
    localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
  });
}

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(message + "\n\nFrom: " + name + "\nEmail: " + email);
    document.querySelector("#formMessage").textContent = "Opening your email app...";
    window.location.href = `mailto:akshari200618@gmail.com?subject=${subject}&body=${body}`;
  });
}
