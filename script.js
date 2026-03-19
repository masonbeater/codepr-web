const yearEl = document.getElementById("year")

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear())
}

const terminalOutput = document.getElementById("terminal-output")
const demoText = `$ codepr review main

PR Intent
Fix payment validation bug

[HIGH] payment.go:84
Missing null check before ProcessPayment

Tests:
Add test for invalid payment amount`

if (terminalOutput) {
  let index = 0
  const render = () => {
    terminalOutput.textContent = demoText.slice(0, index)
    index += 1
    if (index <= demoText.length) {
      setTimeout(render, 18)
      return
    }
    setTimeout(() => {
      index = 0
      render()
    }, 1800)
  }
  render()
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href")
    if (!href || href === "#") {
      return
    }
    const target = document.querySelector(href)
    if (!target) {
      return
    }
    event.preventDefault()
    target.scrollIntoView({ behavior: "smooth", block: "start" })
  })
})

const waitlistForm = document.getElementById("waitlist-form")
const waitlistEmail = document.getElementById("waitlist-email")
const waitlistFeedback = document.getElementById("waitlist-feedback")

if (waitlistForm && waitlistEmail && waitlistFeedback) {
  waitlistForm.addEventListener("submit", (event) => {
    event.preventDefault()
    const email = waitlistEmail.value.trim()
    if (!email.includes("@") || email.startsWith("@") || email.endsWith("@")) {
      waitlistFeedback.textContent = "Please enter a valid email address."
      waitlistFeedback.style.color = "#fca5a5"
      return
    }
    waitlistFeedback.textContent = "Thanks, you are on the waitlist."
    waitlistFeedback.style.color = "#86efac"
    waitlistForm.reset()
  })
}
