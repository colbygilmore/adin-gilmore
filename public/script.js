const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      primaryNavigation.classList.remove("is-open");
    }
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

/* Contact form: sends straight from the browser to Web3Forms. */
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const status = contactForm.querySelector("#contact-form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitLabel = submitButton.textContent;

  const requiredFields = [
    { input: contactForm.querySelector("#contact-name"), message: "Please enter your name." },
    { input: contactForm.querySelector("#contact-email"), message: "Please enter your email address." },
    { input: contactForm.querySelector("#contact-message"), message: "Please enter a message." },
  ];

  const setFieldError = (input, message) => {
    const error = document.getElementById(`${input.id}-error`);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      error.textContent = message;
      error.hidden = false;
    } else {
      input.removeAttribute("aria-invalid");
      error.textContent = "";
      error.hidden = true;
    }
  };

  // The browser's own email check accepts incomplete addresses like "name@gmail",
  // so also require a dot and an ending of 2+ letters after the @ ("name@gmail.com").
  const completeEmail = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;

  const validateField = ({ input, message }) => {
    const value = input.value.trim();
    if (!value) {
      setFieldError(input, message);
      return false;
    }
    if (input.type === "email" && (!input.validity.valid || !completeEmail.test(value))) {
      setFieldError(input, "Please enter a valid email address, like name@example.com.");
      return false;
    }
    setFieldError(input, "");
    return true;
  };

  const showStatus = (type, message) => {
    status.className = `form-status form-status-${type}`;
    status.textContent = message;
    status.hidden = false;
    status.focus();
  };

  // Clear a field's error as soon as the person fixes it.
  requiredFields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.hidden = true;

    const invalid = requiredFields.filter((field) => !validateField(field));
    if (invalid.length) {
      invalid[0].input.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(contactForm));

    // Honeypot was filled in: act as if it worked, but send nothing.
    if (data.botcheck) {
      contactForm.reset();
      showStatus("success", "Thanks! Your message has been sent.");
      return;
    }
    delete data.botcheck;

    if (data.inquiry_type) {
      data.subject = `${data.inquiry_type} from adingilmore.com`;
    } else {
      delete data.inquiry_type;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending…";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        contactForm.reset();
        showStatus("success", "Thanks! Your message has been sent. Adin will get back to you soon.");
      } else {
        showStatus(
          "error",
          "Sorry, your message couldn't be sent. Please try again in a moment."
        );
      }
    } catch {
      showStatus(
        "error",
        "Sorry, your message couldn't be sent. Check your internet connection and try again."
      );
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = submitLabel;
    }
  });
}
