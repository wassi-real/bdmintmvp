// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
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
  
  // Fade in animation on page load
  window.addEventListener("load", () => {
    const heroContent = document.querySelector(".hero-content")
    if (heroContent) {
      heroContent.classList.add("fade-in")
    }
  })
  
  // Navbar background opacity on scroll
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar")
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = "rgba(0, 0, 0, 0.95)"
    } else {
      navbar.style.backgroundColor = "rgba(0, 0, 0, 0.9)"
    }
  })
  
  // Button click handlers
  document.addEventListener("DOMContentLoaded", () => {
    // Get Started button
    const getStartedButtons = document.querySelectorAll(".cta-button")
  
    getStartedButtons.forEach((button) => {
      button.addEventListener("click", function () {
        // Add click animation
        this.style.transform = "scale(0.95)"
        setTimeout(() => {
          this.style.transform = ""
        }, 150)
  
        // You can add actual functionality here
        console.log("Button clicked:", this.textContent)
      })
    })

    // Contact links click tracking
    const contactLinks = document.querySelectorAll(".contact-link")
    contactLinks.forEach((link) => {
      link.addEventListener("click", function () {
        // Add click animation
        this.style.transform = "scale(0.98)"
        setTimeout(() => {
          this.style.transform = ""
        }, 150)

        // Track contact method used
        const contactMethod = this.href.startsWith("mailto:") ? "email" : "whatsapp"
        console.log(`Contact initiated via ${contactMethod}: ${this.textContent}`)
      })
    })

    // Contact item hover effects
    const contactItems = document.querySelectorAll(".contact-item")
    contactItems.forEach((item) => {
      item.addEventListener("mouseenter", function () {
        const icon = this.querySelector(".contact-icon")
        if (icon) {
          icon.style.transform = "scale(1.1) rotate(5deg)"
        }
      })

      item.addEventListener("mouseleave", function () {
        const icon = this.querySelector(".contact-icon")
        if (icon) {
          icon.style.transform = "scale(1) rotate(0deg)"
        }
      })
    })
  })
  
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)
  
  // Observe pricing cards for scroll animations
  document.addEventListener("DOMContentLoaded", () => {
    const pricingCards = document.querySelectorAll(".pricing-card")
    pricingCards.forEach((card, index) => {
      card.style.opacity = "0"
      card.style.transform = "translateY(40px)"
      card.style.transition = `all 0.6s ease ${index * 0.2}s`
      observer.observe(card)
    })
  })
  