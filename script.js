// Smooth scroll helper
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Countdown timer
// Change this date to your actual event start time
const eventDate = new Date("2026-02-15T09:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = eventDate - now;

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const day = 24 * 60 * 60 * 1000;
  const hour = 60 * 60 * 1000;
  const minute = 60 * 1000;
  const second = 1000;

  const days = Math.floor(diff / day);
  const hours = Math.floor((diff % day) / hour);
  const minutes = Math.floor((diff % hour) / minute);
  const seconds = Math.floor((diff % minute) / second);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Create floating particles for background effect
function createParticles() {
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random size between 2px and 6px
    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random position
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    // Random animation delay and duration
    const delay = Math.random() * 15;
    const duration = Math.random() * 10 + 10;
    particle.style.animationDelay = `${delay}s`;
    particle.style.animationDuration = `${duration}s`;
    
    // Random color
    const colors = [
      'rgba(56, 189, 248, 0.5)',
      'rgba(168, 85, 247, 0.5)',
      'rgba(236, 72, 153, 0.5)',
      'rgba(251, 191, 36, 0.5)'
    ];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.boxShadow = `0 0 ${size * 2}px ${colors[Math.floor(Math.random() * colors.length)]}`;
    
    document.body.appendChild(particle);
  }
}

// Initialize particles when page loads
window.addEventListener('load', createParticles);

// Form handling (frontend only)
const form = document.getElementById("registration-form");
const formMessage = document.getElementById("form-message");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const teamName = form["team-name"].value.trim();
    const captainName = form["captain-name"].value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const game = form.game.value;
    const players = form.players.value;
    const level = form.level.value;
    const terms = document.getElementById("terms").checked;

    if (!teamName || !captainName || !email || !phone || !game || !players || !level || !terms) {
      if (formMessage) {
        formMessage.textContent = "Please fill all required fields and accept the terms.";
        formMessage.style.color = "#f97373";
      }
      return;
    }

    // This is where you would send data to a backend / Google Form / API
    if (formMessage) {
      formMessage.textContent = `Registration for team "${teamName}" submitted! We will contact you soon.`;
      formMessage.style.color = "#4ade80";
    }

    form.reset();
  });
}
