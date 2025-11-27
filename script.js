// Modal functionality
const modal = document.getElementById("contactModal")
const closeModalBtn = document.getElementById("closeModal")
const openModalBtns = document.querySelectorAll(".open-contact-modal")
const contactForm = document.getElementById("contactForm")
const successMessage = document.getElementById("successMessage")
const form = document.getElementById("growthPlanForm")

// Open modal
openModalBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault()
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
  })
})

// Close modal
function closeModal() {
  modal.classList.remove("active")
  document.body.style.overflow = ""
  setTimeout(() => {
    contactForm.style.display = "block"
    successMessage.classList.remove("active")
    form.reset()
  }, 300)
}

closeModalBtn.addEventListener("click", closeModal)
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal()
})
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) closeModal()
})

// Form submission
form.addEventListener("submit", (e) => {
  e.preventDefault() // Added preventDefault to handle form properly

  const submitBtn = document.getElementById("submitBtn")
  submitBtn.disabled = true
  submitBtn.textContent = "Sending..."

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const phone = document.getElementById("phone").value
  const message = document.getElementById("message").value

  const subject = encodeURIComponent("Strategy Call Booking Request")
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`)

  window.location.href = `mailto:Angus@cybertize.uk?subject=${subject}&body=${body}`

  setTimeout(() => {
    contactForm.style.display = "none"
    successMessage.classList.add("active")
    submitBtn.disabled = false
    submitBtn.textContent = "Send Message"
  }, 1000)
})

// Portfolio card clicks
document.querySelectorAll(".portfolio-card").forEach((card) => {
  card.addEventListener("click", function (e) {
    if (!e.target.closest(".portfolio-link")) {
      const url = this.getAttribute("data-url")
      if (url) window.open(url, "_blank")
    }
  })
})

document.querySelectorAll(".portfolio-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    e.stopPropagation()
    const card = e.target.closest(".portfolio-card")
    const url = card.getAttribute("data-url")
    if (url) window.open(url, "_blank")
  })
})

// Template card clicks
document.querySelectorAll(".template-card").forEach((card) => {
  card.addEventListener("click", function (e) {
    if (!e.target.closest(".template-link")) {
      const url = this.getAttribute("data-url")
      if (url) window.open(url, "_blank")
    }
  })
})

document.querySelectorAll(".template-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    e.stopPropagation()
    const card = e.target.closest(".template-card")
    const url = card.getAttribute("data-url")
    if (url) window.open(url, "_blank")
  })
})

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    if (this.classList.contains("open-contact-modal")) return
    const href = this.getAttribute("href")
    if (href === "#") {
      e.preventDefault()
      return
    }
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const navHeight = document.querySelector(".nav").offsetHeight
      const targetPosition = target.offsetTop - navHeight - 20
      window.scrollTo({ top: targetPosition, behavior: "smooth" })
    }
  })
})

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

document
  .querySelectorAll(".pain-card, .service-card, .template-card, .portfolio-card, .testimonial-card, .pricing-card")
  .forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "all 0.6s ease"
    observer.observe(el)
  })

// Enhanced nav scroll with active link highlighting
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".nav")
  if (window.scrollY > 100) {
    nav.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.3)"
  } else {
    nav.style.boxShadow = "none"
  }

  // Highlight active section in nav
  const sections = document.querySelectorAll('section[id], div[id="results"]')
  const navLinks = document.querySelectorAll(".nav-link")

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100
    const sectionHeight = section.offsetHeight
    const scrollPosition = window.scrollY

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${section.id}`) {
          link.classList.add("active")
        }
      })
    }
  })
})
