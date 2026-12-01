(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Navbar: solid background once the page is scrolled
   */
  const navbar = select('#navbar')
  if (navbar) {
    const toggleNavbar = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50)
    }
    window.addEventListener('load', toggleNavbar)
    window.addEventListener('scroll', toggleNavbar, { passive: true })
  }

  /**
   * Mobile menu: close the menu after a link is chosen
   */
  const mainNav = select('#mainNav')
  if (mainNav && window.bootstrap) {
    select('#mainNav .nav-link', true).forEach(link => {
      link.addEventListener('click', () => {
        if (mainNav.classList.contains('show')) {
          window.bootstrap.Collapse.getOrCreateInstance(mainNav).hide()
        }
      })
    })
  }

  /**
   * Back to top button
   */
  const backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      backtotop.classList.toggle('active', window.scrollY > 100)
    }
    window.addEventListener('load', toggleBacktotop)
    window.addEventListener('scroll', toggleBacktotop, { passive: true })
  }

  /**
   * Countdown timer
   * Target date is the countdown element's data-count attribute (ISO, local time).
   * Shows 00 once the target has passed.
   */
  const countdown = select('.countdown')
  if (countdown) {
    const target = new Date(countdown.getAttribute('data-count')).getTime()
    const units = {
      days: countdown.querySelector('[data-unit="days"]'),
      hours: countdown.querySelector('[data-unit="hours"]'),
      minutes: countdown.querySelector('[data-unit="minutes"]'),
      seconds: countdown.querySelector('[data-unit="seconds"]')
    }
    let countdownTimer = null

    const pad = (n) => String(n).padStart(2, '0')

    const updateCountdown = () => {
      if (Number.isNaN(target)) {
        return
      }

      const timeleft = Math.max(0, target - Date.now())

      units.days.textContent = Math.floor(timeleft / (1000 * 60 * 60 * 24))
      units.hours.textContent = pad(Math.floor((timeleft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)))
      units.minutes.textContent = pad(Math.floor((timeleft % (1000 * 60 * 60)) / (1000 * 60)))
      units.seconds.textContent = pad(Math.floor((timeleft % (1000 * 60)) / 1000))

      if (timeleft === 0) {
        clearInterval(countdownTimer)
      }
    }

    updateCountdown()
    countdownTimer = setInterval(updateCountdown, 1000)
  }

})()
