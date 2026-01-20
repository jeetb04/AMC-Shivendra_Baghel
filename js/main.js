// ================================
// PAGE LOADER
// ================================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => (loader.style.display = "none"), 500);
  }
});

// ================================
// SCROLL REVEAL
// ================================
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ================================
// CONTACT FORM → BACKEND (JSON STORAGE)
// ================================
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      name: contactForm.querySelector('input[placeholder="Your Name"]').value.trim(),
      email: contactForm.querySelector('input[placeholder="Your Email"]').value.trim(),
      phone: contactForm.querySelector('input[placeholder="Your Phone"]').value.trim(),
      message: contactForm.querySelector("textarea").value.trim()
    };

    if (!data.name || !data.email || !data.message) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      alert(result.message);
      contactForm.reset();
    } catch (error) {
      alert("Failed to send contact form. Please try again.");
    }
  });
}

// ================================
// AMC FORM → BACKEND (JSON STORAGE)
// ================================
const amcForm = document.querySelector("#amc-form");

if (amcForm) {
  amcForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      clientName: amcForm.querySelector('input[placeholder="Client Name"]').value.trim(),
      companyName: amcForm.querySelector('input[placeholder="Company Name"]').value.trim(),
      email: amcForm.querySelector('input[placeholder="Email Address"]').value.trim(),
      phone: amcForm.querySelector('input[placeholder="Phone Number"]').value.trim(),
      plan: amcForm.querySelector("select").value
    };

    if (
      !payload.clientName ||
      !payload.companyName ||
      !payload.email ||
      !payload.phone ||
      payload.plan === "Select AMC Plan"
    ) {
      alert("Please complete all AMC form fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/amc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await res.json();
      alert(result.message);
      amcForm.reset();
    } catch (error) {
      alert("Failed to submit AMC request. Please try again.");
    }
  });
}
