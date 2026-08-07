/* ============================================================
   Nebula Landing Page — Interactions
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  /* ---------- Navbar scroll state ---------- */
  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const closeMenu = () => {
    menuToggle.classList.remove("open");
    mobileMenu.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.classList.toggle("open");
    mobileMenu.classList.toggle("show", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  /* ---------- Reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- Animated counters ---------- */
  const stats = document.querySelectorAll(".stat-num[data-count]");
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  stats.forEach((stat) => statObserver.observe(stat));

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1600;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const value = target * eased;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target.toFixed(decimals) + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Pricing billing toggle ---------- */
  const billingToggle = document.getElementById("billingToggle");
  const monthlyLabel = document.getElementById("monthlyLabel");
  const yearlyLabel = document.getElementById("yearlyLabel");

  function updatePricing(annual) {
    document.querySelectorAll(".amount[data-monthly][data-yearly]").forEach((amount) => {
      const monthly = amount.dataset.monthly;
      const yearly = amount.dataset.yearly;
      const value = annual ? yearly : monthly;

      if (value === "custom") {
        amount.textContent = "Custom";
      } else {
        amount.textContent = "$" + value;
      }
    });

    monthlyLabel.classList.toggle("active", !annual);
    yearlyLabel.classList.toggle("active", annual);
  }

  billingToggle.addEventListener("change", () => {
    updatePricing(billingToggle.checked);
  });
  updatePricing(false);

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Close all others (single-open accordion)
      document.querySelectorAll(".faq-item.open").forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-answer").style.maxHeight = null;
        }
      });

      item.classList.toggle("open", !isOpen);
      question.setAttribute("aria-expanded", String(!isOpen));
      answer.style.maxHeight = isOpen ? null : answer.scrollHeight + "px";
    });
  });

  /* ---------- CTA form ---------- */
  const ctaForm = document.getElementById("ctaForm");
  const ctaSuccess = document.getElementById("ctaSuccess");

  ctaForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = ctaForm.querySelector('input[type="email"]');

    if (email && email.value && email.checkValidity()) {
      // Send users to sign up with their email pre-filled.
      window.location.href = "signup.html?email=" + encodeURIComponent(email.value.trim());
    } else {
      email.reportValidity();
    }
  });

  /* ---------- Smooth scroll for non-anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        // Let native smooth-scroll handle it; just close mobile menu
        closeMenu();
      }
    });
  });
});