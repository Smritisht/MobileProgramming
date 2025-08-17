// BillSnapAI Website JavaScript

document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Navbar scroll effect
  const navbar = document.querySelector(".navbar")
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  })

  // Animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible")
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(".feature-card, .step-card, .pricing-card")
  animatedElements.forEach((el) => {
    el.classList.add("fade-in")
    observer.observe(el)
  })

  // Newsletter form submission
  const newsletterForms = document.querySelectorAll(".newsletter-form")
  newsletterForms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault()
      const email = this.querySelector('input[type="email"]').value

      if (email) {
        // Simulate form submission
        const button = this.querySelector("button")
        const originalText = button.textContent
        button.textContent = "Subscribing..."
        button.disabled = true

        setTimeout(() => {
          button.textContent = "Subscribed!"
          button.classList.remove("btn-primary")
          button.classList.add("btn-success")

          setTimeout(() => {
            button.textContent = originalText
            button.disabled = false
            button.classList.remove("btn-success")
            this.querySelector('input[type="email"]').value = ""
          }, 2000)
        }, 1000)
      }
    })
  })

  // Play button functionality for demo videos
  const playButtons = document.querySelectorAll(".play-button, .play-button-large")
  playButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Simulate video play
      this.innerHTML = '<i class="fas fa-pause"></i>'
      this.style.background = "var(--secondary-color)"

      setTimeout(() => {
        this.innerHTML = '<i class="fas fa-play"></i>'
        this.style.background = "var(--primary-color)"
      }, 3000)
    })
  })

  // Pricing plan selection
  const pricingCards = document.querySelectorAll(".pricing-card")
  pricingCards.forEach((card) => {
    const button = card.querySelector(".btn")
    if (button) {
      button.addEventListener("click", function (e) {
        e.preventDefault()

        // Simulate plan selection
        const originalText = this.textContent
        this.textContent = "Processing..."
        this.disabled = true

        setTimeout(() => {
          this.textContent = "Selected!"
          this.classList.remove("btn-primary", "btn-outline-primary")
          this.classList.add("btn-success")

          setTimeout(() => {
            this.textContent = originalText
            this.disabled = false
            this.classList.remove("btn-success")
            if (originalText.includes("Free")) {
              this.classList.add("btn-outline-primary")
            } else {
              this.classList.add("btn-primary")
            }
          }, 2000)
        }, 1000)
      })
    }
  })

  // Mobile menu enhancement
  const navbarToggler = document.querySelector(".navbar-toggler")
  const navbarCollapse = document.querySelector(".navbar-collapse")

  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener("click", function () {
      this.classList.toggle("active")
    })

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll(".nav-link")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992) {
          navbarCollapse.classList.remove("show")
          navbarToggler.classList.remove("active")
        }
      })
    })
  }

  // Feature card hover effects
  const featureCards = document.querySelectorAll(".feature-card")
  featureCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`

    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-12px) scale(1.02)"
      this.style.boxShadow = "0 25px 50px rgba(0, 0, 0, 0.15)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
      this.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.08)"
    })
  })

  // Contact form validation (if contact form exists)
  const contactForm = document.querySelector("#contactForm")
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const name = this.querySelector("#name").value
      const email = this.querySelector("#email").value
      const message = this.querySelector("#message").value

      if (name && email && message) {
        const submitBtn = this.querySelector('button[type="submit"]')
        const originalText = submitBtn.textContent

        submitBtn.textContent = "Sending..."
        submitBtn.disabled = true

        setTimeout(() => {
          submitBtn.textContent = "Message Sent!"
          submitBtn.classList.add("btn-success")

          setTimeout(() => {
            submitBtn.textContent = originalText
            submitBtn.disabled = false
            submitBtn.classList.remove("btn-success")
            this.reset()
          }, 2000)
        }, 1000)
      }
    })
  }

  // Add loading states to CTA buttons
  const ctaButtons = document.querySelectorAll(".btn-cta, .cta-buttons .btn")
  ctaButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      if (this.getAttribute("href") === "#" || this.getAttribute("href") === "#signup") {
        e.preventDefault()

        const originalText = this.textContent
        this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Loading...'
        this.disabled = true

        setTimeout(() => {
          this.textContent = originalText
          this.disabled = false
        }, 2000)
      }
    })
  })

  // Enhanced phone mockup animations
  const phoneMockups = document.querySelectorAll(".phone-mockup")
  phoneMockups.forEach((phone) => {
    phone.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05) rotateY(5deg)"
    })

    phone.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1) rotateY(0deg)"
    })
  })

  // App store badge interactions
  const appStoreBadges = document.querySelectorAll(".app-store-badges img")
  appStoreBadges.forEach((badge) => {
    badge.addEventListener("click", function (e) {
      e.preventDefault()

      // Add click animation
      this.style.transform = "scale(0.95)"
      setTimeout(() => {
        this.style.transform = "scale(1.05)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      }, 100)

      // Simulate app store redirect
      const isAppStore = this.alt.includes("App Store")
      const message = isAppStore ? "Redirecting to App Store..." : "Redirecting to Google Play..."

      // You could replace this with actual app store links
      console.log(message)
    })
  })
})

// Add CSS for navbar scroll effect
const style = document.createElement("style")
style.textContent = `
    .navbar.scrolled {
        background-color: rgba(255, 255, 255, 0.95) !important;
        backdrop-filter: blur(10px);
        box-shadow: 0 2px 20px rgba(0,0,0,0.1);
    }
    
    .navbar-toggler.active .navbar-toggler-icon {
        transform: rotate(45deg);
    }
    
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    @media (max-width: 768px) {
        .navbar-collapse {
            background: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
    }
`
document.head.appendChild(style)
