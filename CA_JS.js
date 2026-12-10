// Select HTML elements
const menuButton = document.querySelector("#menuButton");
const navLinks = document.querySelector("#navLinks");
const yearElement = document.querySelector("#year");

// Display current year
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Mobile navigation menu
if (menuButton && navLinks) {

  menuButton.addEventListener("click", () => {

    // Open or close menu
    const isOpen = navLinks.classList.toggle("is-open");

    // Update accessibility attributes
    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    // Change menu icon
    menuButton.textContent = isOpen ? "✕" : "☰";

  });

  // Close menu after selecting a link
  navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("is-open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

      menuButton.textContent = "☰";

    });

  });

}