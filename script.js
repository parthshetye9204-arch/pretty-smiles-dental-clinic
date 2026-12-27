
/* =========================================
   PRETTY SMILES DENTAL CLINIC
   Main JavaScript
========================================= */


/* -----------------------------------------
   1. WHATSAPP CONFIGURATION

   Change this number whenever required.

   Format:
   Country code + mobile number
   No spaces, + signs or special characters.

   Current number:
   India: 91
   Clinic: 7276158151
----------------------------------------- */

const WHATSAPP_NUMBER = "917276158151";


/* -----------------------------------------
   2. MOBILE NAVIGATION
----------------------------------------- */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

  });

  // Close menu when a navigation link is clicked.

  document.querySelectorAll(".nav-link, .nav-cta").forEach(link => {

    link.addEventListener("click", () => {

      navMenu.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

    });

  });

  // Close menu when Escape is pressed.

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      navMenu.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

    }

  });

}


/* -----------------------------------------
   3. FAQ ACCORDION

   Only one FAQ opens at a time.
----------------------------------------- */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

  item.addEventListener("toggle", () => {

    if (item.open) {

      faqItems.forEach(otherItem => {

        if (otherItem !== item) {
          otherItem.open = false;
        }

      });

    }

  });

});


/* -----------------------------------------
   4. SCROLL ANIMATIONS
----------------------------------------- */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

  const observer = new IntersectionObserver((entries, observerInstance) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observerInstance.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


/* -----------------------------------------
   5. AUTOMATIC COPYRIGHT YEAR
----------------------------------------- */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/* -----------------------------------------
   6. WHATSAPP CONTACT LINKS

   Uses the same editable number.
----------------------------------------- */

document.querySelectorAll("[data-whatsapp-link]").forEach(link => {

  link.href = `https://wa.me/${WHATSAPP_NUMBER}`;

});


/* -----------------------------------------
   7. APPOINTMENT FORM

   No backend.
   No database.
   No form storage.

   Information is placed into a WhatsApp
   message only after the visitor submits.
----------------------------------------- */

const appointmentForm = document.getElementById("appointmentForm");

const formStatus = document.getElementById("formStatus");


if (appointmentForm) {

  appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values.

    const fullName = document.getElementById("fullName").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const service = document.getElementById("service").value;

    const date = document.getElementById("date").value;

    const message = document.getElementById("message").value.trim();


    // Required field validation.

    if (!fullName || !mobile) {

      showFormStatus(
        "Please enter your name and mobile number.",
        true
      );

      return;

    }


    // Name validation.

    if (fullName.length < 2) {

      showFormStatus(
        "Please enter a valid full name.",
        true
      );

      return;

    }


    // Mobile number validation.
    // Allows digits, spaces, brackets, hyphens and
    // an optional leading + sign.

    const mobilePattern = /^\+?[0-9\s()-]{8,20}$/;

    if (!mobilePattern.test(mobile)) {

      showFormStatus(
        "Please enter a valid mobile number.",
        true
      );

      return;

    }


    // Prevent a past appointment date.

    if (date) {

      const selectedDate = new Date(date + "T00:00:00");

      const today = new Date();

      today.setHours(0, 0, 0, 0);

      if (
        Number.isNaN(selectedDate.getTime()) ||
        selectedDate < today
      ) {

        showFormStatus(
          "Please select today or a future appointment date.",
          true
        );

        return;

      }

    }


    // Format date for WhatsApp.

    let formattedDate = "Not specified";

    if (date) {

      const dateParts = date.split("-");

      if (dateParts.length === 3) {

        formattedDate =
          `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

      }

    }


    // Create WhatsApp message.

    const whatsappMessage =

`Hello Pretty Smiles Dental Clinic!

I would like to enquire about an appointment.

Patient Details:
Name: ${fullName}
Mobile Number: ${mobile}

Dental Service:
${service || "Not specified"}

Preferred Appointment Date:
${formattedDate}

Additional Message:
${message || "No additional message"}

Thank you.`;


    // Properly encode the entire message.
    // encodeURIComponent handles spaces, newlines,
    // punctuation and special characters.

    const encodedMessage = encodeURIComponent(whatsappMessage);


    // Construct official WhatsApp Click-to-Chat URL.

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;


    // Open WhatsApp in a new tab.
    // This action is directly triggered by the user's
    // form submission, avoiding unnecessary async steps.

    const whatsappWindow = window.open(
    whatsappURL,
    "_blank"
    );

    if (whatsappWindow) {

    whatsappWindow.opener = null;

    showFormStatus(
        "WhatsApp has been opened with your enquiry. Please press Send to submit it.",
        false
    );

    } else {

    window.location.assign(whatsappURL);

    }


    // If the browser blocks the new tab, fall back
    // to navigating to WhatsApp in the current tab.

    if (!whatsappWindow) {

      window.location.assign(whatsappURL);

    } else {

      showFormStatus(
        "WhatsApp has been opened with your enquiry. Please press Send to submit it.",
        false
      );

    }

  });

}


/* -----------------------------------------
   8. FORM STATUS MESSAGE
----------------------------------------- */

function showFormStatus(message, isError) {

  if (!formStatus) return;

  formStatus.textContent = message;

  formStatus.style.color = isError
    ? "#c13a5b"
    : "#267a43";

}


// TESTIMONIAL SLIDER

const reviews = [
  {
    name: "Ameya Gharat",
    rating: 5,
    text: "It would be an honor to share a positive experience regarding your recent dental visit. The care provided was exceptionally professional and attentive. Every aspect of the appointment was handled with great precision and kindness. I felt very comfortable and well-informed throughout the entire process. I truly appreciate the excellent service and the positive impact it has had on my oral health."
  },
  {
    name: "Namita Gadge",
    rating: 5,
    text: "Dr. Pranita is an excellent dentist—polite, professional, and very clear in her explanations. She made the whole process smooth and comfortable, from scans to treatment planning. Highly recommend Pretty Smiles Dental Clinic for quality care!"
  },
  {
    name: "Purva Bhoyar",
    rating: 5,
    text: "The Clinic offers excellent hospitality.The doctor is attentive, patient, and skilled. The environment feels warm and comfortable, making dental visits stress-free. Truly a great experience every time."
  }
];

const slider = document.getElementById("testimonialSlider");

if (slider && reviews.length > 0) {
  const card = document.getElementById("testimonialCard");
  const reviewText = document.getElementById("reviewText");
  const reviewName = document.getElementById("reviewName");
  const reviewStars = document.getElementById("reviewStars");
  const reviewInitial = document.getElementById("reviewInitial");
  const dotsContainer = document.getElementById("testimonialDots");
  const prevButton = document.getElementById("prevReview");
  const nextButton = document.getElementById("nextReview");

  let currentReview = 0;
  let sliderInterval;
  let isPaused = false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function showReview(index) {
    currentReview = (index + reviews.length) % reviews.length;

    const review = reviews[currentReview];

    card.classList.add("fade-out");

    window.setTimeout(() => {
      reviewText.textContent = review.text;
      reviewName.textContent = review.name;
      reviewStars.textContent = "★".repeat(
        Math.max(0, Math.min(5, review.rating))
      );
      reviewInitial.textContent =
        review.name.trim().charAt(0).toUpperCase();

      document.querySelectorAll(".testimonial-dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === currentReview);
        dot.setAttribute(
          "aria-current",
          i === currentReview ? "true" : "false"
        );
      });

      card.classList.remove("fade-out");
    }, reducedMotion ? 0 : 350);
  }

  reviews.forEach((review, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "testimonial-dot";
    dot.setAttribute("aria-label", `Show review ${index + 1}`);

    dot.addEventListener("click", () => {
      showReview(index);
      restartSlider();
    });

    dotsContainer.appendChild(dot);
  });

  function nextReview() {
    showReview(currentReview + 1);
  }

  function previousReview() {
    showReview(currentReview - 1);
  }

  function startSlider() {
    clearInterval(sliderInterval);

    if (!isPaused && !document.hidden &&
        !reducedMotion && reviews.length > 1) {
      sliderInterval = setInterval(nextReview, 5000);
    }
  }

  function restartSlider() {
    startSlider();
  }

  nextButton.addEventListener("click", () => {
    nextReview();
    restartSlider();
  });

  prevButton.addEventListener("click", () => {
    previousReview();
    restartSlider();
  });

  slider.addEventListener("mouseenter", () => {
    isPaused = true;
    clearInterval(sliderInterval);
  });

  slider.addEventListener("mouseleave", () => {
    isPaused = false;
    startSlider();
  });

  slider.addEventListener("focusin", () => {
    isPaused = true;
    clearInterval(sliderInterval);
  });

  slider.addEventListener("focusout", (event) => {
    if (!slider.contains(event.relatedTarget)) {
      isPaused = false;
      startSlider();
    }
  });

  document.addEventListener("visibilitychange", startSlider);

  showReview(0);
  startSlider();
}



/* =====================================
   INTERACTIVE DENTAL SERVICE POPUPS
===================================== */

// Clinic WhatsApp number
const SERVICE_WHATSAPP_NUMBER = "917276158151";

// Service information
const dentalServices = {

  general: {
    title: "General Dentistry",
    icon: "✦",
    description:
      "General dentistry focuses on maintaining your oral health. A dental consultation can help identify concerns, assess your teeth and gums, and discuss suitable dental care options."
  },

  cleaning: {
    title: "Teeth Cleaning",
    icon: "◇",
    description:
      "Professional teeth cleaning helps remove plaque and hardened deposits from teeth. Ask the dentist whether professional cleaning is appropriate for your oral health needs."
  },

  whitening: {
    title: "Teeth Whitening",
    icon: "☼",
    description:
      "Teeth whitening involves procedures intended to improve the appearance of discoloured teeth. A dental consultation can help determine suitable options and whether whitening is appropriate."
  },

  "root-canal": {
    title: "Root Canal Treatment",
    icon: "⌁",
    description:
      "Root canal treatment addresses problems affecting the soft tissue inside a tooth. The dentist can assess your symptoms and explain whether this treatment may be appropriate."
  },

  fillings: {
    title: "Dental Fillings",
    icon: "＋",
    description:
      "Dental fillings are used to restore teeth affected by cavities or certain types of damage. Your dentist can discuss suitable restoration options based on your dental condition."
  },

  braces: {
    title: "Braces & Aligners",
    icon: "⌘",
    description:
      "Braces and clear aligners are options used to address teeth alignment concerns. A dental assessment can help determine which options may be suitable for your needs."
  },

  cosmetic: {
    title: "Cosmetic Dentistry",
    icon: "♡",
    description:
      "Cosmetic dentistry focuses on improving the appearance of your smile. Discuss your smile-related concerns with the dentist to understand possible treatment options."
  },

  implants: {
    title: "Dental Implants",
    icon: "◎",
    description:
      "Dental implants are one option for replacing missing teeth. A professional dental assessment is necessary to determine suitability and discuss possible treatment options."
  }

};


// Get popup elements
const serviceModal = document.getElementById("serviceModal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalWhatsapp = document.getElementById("modalWhatsapp");
const modalClose = document.querySelector(".modal-close");


// Open popup
function openServiceModal(serviceKey) {

  const service = dentalServices[serviceKey];

  if (!service || !serviceModal) return;

  modalIcon.textContent = service.icon;
  modalTitle.textContent = service.title;
  modalDescription.textContent = service.description;

  // Generate WhatsApp enquiry
  const message =
    `Hello Pretty Smiles Dental Clinic,\n\n` +
    `I would like to enquire about: ${service.title}.\n\n` +
    `Please share more information about this service.\n\n` +
    `Thank you.`;

  const whatsappURL =
    `https://wa.me/${SERVICE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  modalWhatsapp.href = whatsappURL;

  // Open popup
  if (!serviceModal.open) {
    serviceModal.showModal();
  }
}


// Close popup
function closeServiceModal() {
  if (serviceModal && serviceModal.open) {
    serviceModal.close();
  }
}


// Attach click and keyboard events to cards
document.querySelectorAll(".service-card[data-service]").forEach(card => {

  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");

  const serviceKey = card.dataset.service;

  card.setAttribute(
    "aria-label",
    `Learn more about ${dentalServices[serviceKey]?.title || "dental service"}`
  );

  card.addEventListener("click", () => {
    openServiceModal(serviceKey);
  });

  card.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openServiceModal(serviceKey);
    }

  });

});


// Close using X button
if (modalClose) {
  modalClose.addEventListener("click", closeServiceModal);
}


// Close by clicking outside popup
if (serviceModal) {

  serviceModal.addEventListener("click", event => {

    if (event.target === serviceModal) {
      closeServiceModal();
    }

  });

}


// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});