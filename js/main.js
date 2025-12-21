/**
 * Portfolio Website - Main JavaScript
 * Handles navigation, form submission, and smooth scrolling
 */

(function () {
  "use strict";

  alert("JavaScript is loading!");

  // Mark JS as enabled (used for CSS-driven animations without breaking no-JS)
  document.documentElement.classList.add("js");
  console.log("JavaScript loaded and running");

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isAdminView =
    new URLSearchParams(window.location.search).get("admin") === "1";

  // ============================================
  // Toast Notifications (lightweight)
  // ============================================
  let toastRegion = null;

  function ensureToastRegion() {
    if (toastRegion) return toastRegion;
    toastRegion = document.createElement("div");
    toastRegion.className = "toast-region";
    toastRegion.setAttribute("aria-live", "polite");
    toastRegion.setAttribute("aria-relevant", "additions");
    document.body.appendChild(toastRegion);
    return toastRegion;
  }

  function showNotification(message, title = "Notification") {
    const region = ensureToastRegion();
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
            <div class="toast__title">${escapeHtml(title)}</div>
            <div class="toast__message">${escapeHtml(message)}</div>
        `;
    region.appendChild(toast);

    // Auto dismiss
    const ttl = 4200;
    setTimeout(() => {
      toast.classList.add("is-hiding");
      setTimeout(() => toast.remove(), 280);
    }, ttl);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // ============================================
  // Translations
  // ============================================
  const translations = {
    en: {
      nav: {
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        education: "Education",
        contact: "Contact",
      },
      hero: {
        greeting: "Hello, I'm",
        subtitle: "Software Engineer & Full-Stack Developer",
        description:
          "A passionate software engineer specializing in building scalable web applications and robust backend systems. I design and develop full-stack solutions with a focus on performance, maintainability, and user experience. With expertise in modern frameworks and cloud technologies, I transform complex requirements into elegant software solutions.",
        projectsBtn: "View Projects",
        contactBtn: "Contact Me",
      },
      about: {
        title: "About Me",
        content: [
          "I'm a Software Engineer with a Bachelor's degree in Software Engineering from The University of Dodoma, graduating in July 2026. My academic foundation, combined with hands-on experience in building production-ready applications, has equipped me with both theoretical knowledge and practical expertise in modern software development.",
          "My expertise spans <strong>full-stack development</strong>, where I architect and build scalable applications from the ground up. I specialize in <strong>backend development</strong> using Spring Boot, .NET, and Node.js, creating robust RESTful APIs and microservices. On the frontend, I craft intuitive user interfaces with React and modern JavaScript frameworks, ensuring seamless user experiences.",
          "I'm particularly passionate about <strong>system design</strong> and <strong>software architecture</strong>, focusing on building maintainable, scalable solutions that can grow with business needs. My experience includes working with various databases (PostgreSQL, MySQL, MongoDB), implementing authentication systems, and deploying applications to cloud platforms.",
          "Currently, I'm working on professional projects including a business management system for GGS Company, where I apply best practices in software engineering to deliver high-quality solutions. I believe in writing clean, testable code and following agile development methodologies to ensure project success.",
        ],
      },
      skills: {
        title: "Skills",
      },
      projects: {
        title: "Projects",
      },
      education: {
        title: "Education",
      },
      contact: {
        title: "Contact Me",
        name: "Name",
        email: "Email",
        message: "Message",
        submit: "Send Message",
      },
      footer: {
        text: "Built with HTML, CSS, and JavaScript",
      },
    },
    sw: {
      nav: {
        home: "Nyumbani",
        about: "Kuhusu",
        skills: "Ujuzi",
        projects: "Miradi",
        education: "Elimu",
        contact: "Wasiliana",
      },
      hero: {
        greeting: "Habari, Mimi ni",
        subtitle: "Mhandisi Programu & Msanidi Programu Kamili",
        description:
          "Mhandisi programu mwenye shauku ya kujenga programu za wavuti zinazoweza kupanuka na mifumo thabiti ya nyuma. Ninabuni na kukuza suluhisho za programu kamili kwa kuzingatia utendaji, uendelevu, na uzoefu wa mtumiaji. Kwa ujuzi katika mifumo ya kisasa na teknolojia za wingu, mimi hubadilisha mahitaji magumu kuwa suluhisho maridadi za programu.",
        projectsBtn: "Tazama Miradi",
        contactBtn: "Wasiliana Nami",
      },
      about: {
        title: "Kuhusu Mimi",
        content: [
          "Mimi ni Mhandisi Programu mwenye Shahada ya Kwanza ya Uhandisi Programu kutoka Chuo Kikuu cha Dodoma, nitakapomaliza Julai 2026. Msingi wangu wa kitaaluma, pamoja na uzoefu wa vitendo katika kujenga programu tayari kwa uzalishaji, umenipa maarifa ya kinadharia na ujuzi wa vitendo katika ukuzaji wa programu wa kisasa.",
          "Ujuzi wangu unajumuisha <strong>ukuzaji wa programu kamili</strong>, ambapo mimi hupanga na kujenga programu zinazoweza kupanuka tangu mwanzo. Ninazingatia <strong>ukuzaji wa nyuma</strong> kwa kutumia Spring Boot, .NET, na Node.js, nikijenga APIs thabiti za RESTful na huduma ndogo. Mbele, mimi hutengeneza violesura vya mtumiaji vya angavu na React na mifumo ya kisasa ya JavaScript, kuhakikisha uzoefu bora wa mtumiaji.",
          "Nina shauku sana kuhusu <strong>ubunifu wa mfumo</strong> na <strong>usanifu wa programu</strong>, nikiangazia kujenga suluhisho zinazoweza kudumishwa na kupanuka zinazoweza kukua pamoja na mahitaji ya biashara. Uzoefu wangu unajumuisha kufanya kazi na hifadhidata mbalimbali (PostgreSQL, MySQL, MongoDB), kutekeleza mifumo ya uthibitishaji, na kupeleka programu kwenye majukwaa ya wingu.",
          "Kwa sasa, ninafanya kazi kwenye miradi ya kitaaluma ikijumuisha mfumo wa usimamizi wa biashara kwa ajili ya Kampuni ya GGS, ambapo mimi hutumia mbinu bora za uhandisi programu kutoa suluhisho za ubora wa juu. Ninaamini katika kuandika msimbo safi unaoweza kupimika na kufuata mbinu za agile ili kuhakikisha mafanikio ya mradi.",
        ],
      },
      skills: {
        title: "Ujuzi",
      },
      projects: {
        title: "Miradi",
      },
      education: {
        title: "Elimu",
      },
      contact: {
        title: "Wasiliana Nami",
        name: "Jina",
        email: "Barua pepe",
        message: "Ujumbe",
        submit: "Tuma Ujumbe",
      },
      footer: {
        text: "Imejengwa kwa HTML, CSS, na JavaScript",
      },
    },
  };

  // ============================================
  // Theme & Language Management
  // ============================================
  let currentTheme = localStorage.getItem("theme") || "light";
  let currentLang = localStorage.getItem("language") || "en";

  console.log(
    "Initial theme from localStorage:",
    localStorage.getItem("theme")
  );
  console.log("Current theme set to:", currentTheme);

  function setTheme(theme) {
    alert("setTheme called with: " + theme);
    console.log("setTheme called with:", theme);
    document.documentElement.setAttribute("data-theme", theme);
    console.log(
      "data-theme attribute set to:",
      document.documentElement.getAttribute("data-theme")
    );
    localStorage.setItem("theme", theme);
    currentTheme = theme;

    // Test: directly set styles
    if (theme === "dark") {
      document.body.style.backgroundColor = "#ff0000"; // Red for testing
      document.body.style.color = "#ffffff";
    } else {
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#000000";
    }

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle.querySelector(".theme-icon");
    if (theme === "dark") {
      themeIcon.textContent = "☀️";
      themeToggle.setAttribute("data-theme", "dark");
    } else {
      themeIcon.textContent = "🌙";
      themeToggle.removeAttribute("data-theme");
    }
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("language", lang);

    const langToggle = document.getElementById("langToggle");
    const langText = langToggle.querySelector(".lang-text");
    langText.textContent = lang.toUpperCase();

    if (lang === "sw") {
      langToggle.setAttribute("data-lang", "sw");
    } else {
      langToggle.removeAttribute("data-lang");
    }

    updateContent();
  }

  function updateContent() {
    const t = translations[currentLang];

    // Update navigation
    document.querySelector('a[href="#home"]').textContent = t.nav.home;
    document.querySelector('a[href="#about"]').textContent = t.nav.about;
    document.querySelector('a[href="#skills"]').textContent = t.nav.skills;
    document.querySelector('a[href="#projects"]').textContent = t.nav.projects;
    document.querySelector('a[href="#education"]').textContent =
      t.nav.education;
    document.querySelector('a[href="#contact"]').textContent = t.nav.contact;

    // Update hero section
    document.querySelector(".greeting").textContent = t.hero.greeting;
    const subtitleEl = document.querySelector(".hero-subtitle");
    subtitleEl.textContent = t.hero.subtitle;
    subtitleEl.setAttribute("data-text", t.hero.subtitle);
    document.querySelector(".hero-description").innerHTML = t.hero.description;
    document.querySelector('.hero-buttons a[href="#projects"]').textContent =
      t.hero.projectsBtn;
    document.querySelector('.hero-buttons a[href="#contact"]').textContent =
      t.hero.contactBtn;

    // Update about section
    document.querySelector("#about .section-title").textContent = t.about.title;
    const aboutParagraphs = document.querySelectorAll("#about .about-text p");
    t.about.content.forEach((content, index) => {
      if (aboutParagraphs[index]) {
        aboutParagraphs[index].innerHTML = content;
      }
    });

    // Update other sections
    const skillsTitle = document.querySelector("#skills .section-title");
    if (skillsTitle) skillsTitle.textContent = t.skills.title;

    const projectsTitle = document.querySelector("#projects .section-title");
    if (projectsTitle) projectsTitle.textContent = t.projects.title;

    const educationTitle = document.querySelector("#education .section-title");
    if (educationTitle) educationTitle.textContent = t.education.title;

    const contactTitle = document.querySelector("#contact .section-title");
    if (contactTitle) contactTitle.textContent = t.contact.title;

    // Update contact form
    const nameLabel = document.querySelector('label[for="name"]');
    if (nameLabel) nameLabel.textContent = t.contact.name;

    const emailLabel = document.querySelector('label[for="email"]');
    if (emailLabel) emailLabel.textContent = t.contact.email;

    const messageLabel = document.querySelector('label[for="message"]');
    if (messageLabel) messageLabel.textContent = t.contact.message;

    const submitBtn = document.querySelector('#contact button[type="submit"]');
    if (submitBtn) submitBtn.textContent = t.contact.submit;

    // Update footer
    const footerNote = document.querySelector(".footer-note");
    if (footerNote) footerNote.textContent = t.footer.text;
  }

  // ============================================
  // Hero Name Animation (letter-by-letter)
  // ============================================
  function splitHeroName() {
    const nameEl =
      document.getElementById("heroName") || document.querySelector(".name");
    if (!nameEl) return;
    if (nameEl.dataset.split === "true") return;

    const fullName = (nameEl.textContent || "").trim();
    if (!fullName) return;

    nameEl.dataset.split = "true";
    nameEl.setAttribute("aria-label", fullName);
    nameEl.setAttribute("role", "text");

    // Clear existing content
    nameEl.textContent = "";

    // Provide a single readable string for screen readers
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = fullName;
    nameEl.appendChild(sr);

    // Create animated characters
    Array.from(fullName).forEach((ch, i) => {
      const span = document.createElement("span");
      span.className = "name__char";
      span.style.setProperty("--i", i);
      span.textContent = ch === " " ? "\u00A0" : ch;
      span.setAttribute("aria-hidden", "true");
      nameEl.appendChild(span);
    });
  }

  function animateHeroIntro() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    if (prefersReducedMotion) return;
    // Trigger before first paint (script is loaded at end of body)
    hero.classList.add("is-animated");
  }

  // ============================================
  // Typing Animation for Subtitle
  // ============================================
  function typeWriter(element, text, speed = 50) {
    if (!element || prefersReducedMotion) {
      element.textContent = text;
      return;
    }

    let i = 0;
    element.textContent = "";

    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }

    // Start typing after a delay
    setTimeout(type, 1000);
  }

  function initTypingAnimation() {
    const subtitle = document.querySelector(".hero-subtitle");
    if (!subtitle) return;

    const text = subtitle.getAttribute("data-text") || subtitle.textContent;
    typeWriter(subtitle, text);
  }

  // ============================================
  // Navigation Toggle (Mobile)
  // ============================================
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", function (event) {
    const isClickInsideNav = navMenu.contains(event.target);
    const isClickOnToggle = navToggle.contains(event.target);

    if (
      !isClickInsideNav &&
      !isClickOnToggle &&
      navMenu.classList.contains("active")
    ) {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    }
  });

  // ============================================
  // Navbar Scroll Effect
  // ============================================
  const navbar = document.getElementById("navbar");
  let lastScroll = 0;

  window.addEventListener("scroll", function () {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });

  // ============================================
  // Smooth Scrolling for Anchor Links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Skip empty hash links
      if (href === "#") {
        e.preventDefault();
        return;
      }

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();
        const offsetTop = target.offsetTop - 80; // Account for fixed navbar

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });

  // ============================================
  // Active Navigation Link Highlighting
  // ============================================
  const sections = document.querySelectorAll("section[id]");
  const navLinksArray = Array.from(document.querySelectorAll(".nav-link"));

  function highlightActiveSection() {
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinksArray.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightActiveSection);
  window.addEventListener("load", highlightActiveSection);

  // ============================================
  // Socket.IO Real-Time Notifications
  // ============================================
  let socket = null;

  // Initialize Socket.IO connection (only if Socket.IO is loaded)
  if (typeof io !== "undefined") {
    const BACKEND_URL =
      window.location.hostname === "localhost"
        ? "http://localhost:3000"
        : window.location.origin.replace(
            /^https?:\/\/([^\/]+).*/,
            "https://$1:3000"
          );

    try {
      socket = io(BACKEND_URL);

      socket.on("connect", () => {
        console.log("Connected to backend server");
      });

      socket.on("new-message", (notification) => {
        console.log("New message received:", notification);
        // Only show real-time toasts in admin view to avoid distracting visitors
        if (isAdminView) {
          showNotification(
            `New message from ${notification.name}`,
            "New Contact"
          );
        }
      });

      socket.on("disconnect", () => {
        console.log("Disconnected from backend server");
      });
    } catch (error) {
      console.warn("Socket.IO connection failed:", error);
    }
  }

  // ============================================
  // Contact Form Handling
  // ============================================
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        message: document.getElementById("message").value.trim(),
      };

      // Basic validation
      if (!formData.name || !formData.email || !formData.message) {
        showFormMessage("Please fill in all fields.", "error");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        showFormMessage("Please enter a valid email address.", "error");
        return;
      }

      // Show loading message
      showFormMessage("Sending message...", "info");

      // Disable submit button
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalButtonText = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";

      // Backend API endpoint
      // Update this to match your backend deployment URL
      const API_URL =
        window.location.hostname === "localhost"
          ? "http://localhost:3000/api/contact"
          : `${window.location.origin.replace(
              /^https?:\/\/([^\/]+).*/,
              "https://$1:3000"
            )}/api/contact`;

      // Send form data to backend
      fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.success) {
            showFormMessage(
              "Thank you! Your message has been sent. I'll get back to you soon.",
              "success"
            );
            showNotification(
              "Message sent successfully. Thanks for reaching out!",
              "Sent"
            );
            contactForm.reset();
          } else {
            showFormMessage(
              data.error || "Failed to send message. Please try again.",
              "error"
            );
          }
        })
        .catch((error) => {
          console.error("Error:", error);
          showFormMessage(
            "Unable to send message. Please check your connection and try again.",
            "error"
          );
        })
        .finally(() => {
          // Re-enable submit button
          submitButton.disabled = false;
          submitButton.textContent = originalButtonText;
        });
    });
  }

  /**
   * Display form message to user
   * @param {string} message - Message to display
   * @param {string} type - Message type: 'success', 'error', or 'info'
   */
  function showFormMessage(message, type) {
    // Remove existing message if any
    const existingMessage = contactForm.querySelector(".form-message");
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create message element
    const messageEl = document.createElement("div");
    messageEl.className = `form-message form-message-${type}`;
    messageEl.textContent = message;
    messageEl.style.cssText = `
            padding: 1rem;
            margin-bottom: 1rem;
            border-radius: 8px;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        `;

    // Style based on type
    if (type === "success") {
      messageEl.style.backgroundColor = "#d1fae5";
      messageEl.style.color = "#065f46";
      messageEl.style.border = "1px solid #6ee7b7";
    } else if (type === "error") {
      messageEl.style.backgroundColor = "#fee2e2";
      messageEl.style.color = "#991b1b";
      messageEl.style.border = "1px solid #fca5a5";
    } else {
      messageEl.style.backgroundColor = "#dbeafe";
      messageEl.style.color = "#1e40af";
      messageEl.style.border = "1px solid #93c5fd";
    }

    // Insert message before submit button
    const submitButton = contactForm.querySelector('button[type="submit"]');
    contactForm.insertBefore(messageEl, submitButton);

    // Auto-remove success/info messages after 5 seconds
    if (type === "success" || type === "info") {
      setTimeout(() => {
        messageEl.style.animation = "slideOut 0.3s ease";
        setTimeout(() => {
          if (messageEl.parentNode) {
            messageEl.remove();
          }
        }, 300);
      }, 5000);
    }
  }

  // ============================================
  // Intersection Observer for Reveal Animations (staggered)
  // ============================================
  function initReveals() {
    const sections = document.querySelectorAll("section");
    const selectors = [
      ".section-title",
      ".about-text p",
      ".skill-category",
      ".project-card",
      ".education-card",
      ".contact-item",
      ".contact-form",
    ].join(", ");

    const all = [];

    sections.forEach((section) => {
      const els = Array.from(section.querySelectorAll(selectors));
      els.forEach((el, i) => {
        el.classList.add("reveal");
        el.style.setProperty("--reveal-delay", `${Math.min(i * 70, 420)}ms`);
        all.push(el);
      });
    });

    if (prefersReducedMotion) {
      all.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    all.forEach((el) => observer.observe(el));
  }

  // Kick off hero + reveals
  splitHeroName();
  animateHeroIntro();
  initTypingAnimation();
  initReveals();

  // ============================================
  // Scroll to Top Button (Optional Enhancement)
  // ============================================
  function createScrollToTopButton() {
    const button = document.createElement("button");
    button.innerHTML = "↑";
    button.className = "scroll-to-top";
    button.setAttribute("aria-label", "Scroll to top");
    button.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            width: 50px;
            height: 50px;
            background-color: #2563eb;
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        `;

    button.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });

    document.body.appendChild(button);

    // Show/hide button based on scroll position
    window.addEventListener("scroll", function () {
      if (window.pageYOffset > 300) {
        button.style.opacity = "1";
        button.style.visibility = "visible";
      } else {
        button.style.opacity = "0";
        button.style.visibility = "hidden";
      }
    });

    // Hover effect
    button.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.1)";
      this.style.backgroundColor = "#1e40af";
    });

    button.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)";
      this.style.backgroundColor = "#2563eb";
    });
  }

  // Initialize scroll to top button
  createScrollToTopButton();

  // ============================================
  // Performance Optimization: Lazy Loading Images
  // ============================================
  if ("loading" in HTMLImageElement.prototype) {
    const images = document.querySelectorAll("img[data-src]");
    images.forEach((img) => {
      img.src = img.dataset.src;
    });
  } else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
    document.body.appendChild(script);
  }

  // ============================================
  // Theme & Language Toggle Initialization
  // ============================================
  document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");
    const langToggle = document.getElementById("langToggle");

    console.log("Theme toggle element:", themeToggle);
    console.log("Theme toggle found:", !!themeToggle);

    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        alert("Theme toggle clicked! Current theme: " + currentTheme);
        console.log("Theme toggle clicked");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        setTheme(newTheme);
      });
    } else {
      alert("Theme toggle not found!");
      console.error("Theme toggle not found!");
    }

    if (langToggle) {
      langToggle.addEventListener("click", function () {
        const newLang = currentLang === "en" ? "sw" : "en";
        setLanguage(newLang);
      });
    }

    // Initialize theme and language on page load
    setTheme(currentTheme);
    setLanguage(currentLang);
  });

  // ============================================
  // Console Welcome Message
  // ============================================
  console.log(
    "%c👋 Welcome to my portfolio!",
    "font-size: 20px; font-weight: bold; color: #2563eb;"
  );
  console.log(
    "%cFeel free to explore the code and reach out if you have any questions.",
    "font-size: 14px; color: #64748b;"
  );
})();
