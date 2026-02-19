// Core modal + interaction logic and background effects

document.addEventListener("DOMContentLoaded", () => {
    const modalBackdrop = document.querySelector("[data-modal-backdrop]");
    const modalDialog = document.querySelector("[data-modal-dialog]");
    const closeButton = document.querySelector("[data-modal-close]");
    const eventNameEl = document.querySelector("[data-modal-event-name]");
    const categoryEl = document.querySelector("[data-modal-category]");
    const teamSizeEl = document.querySelector("[data-modal-team-size]");
    const rulesListEl = document.querySelector("[data-modal-rules]");
    const spotlight = document.querySelector(".spotlight-overlay");
  
    // Shared rules applied to all events
    const genericRules = [
      "Participants must report to their respective venues on time as per the schedule communicated.",
      "The decision of the judges and event coordinators will be final and binding in all matters.",
      "Any form of malpractice, plagiarism, or unfair advantage will lead to immediate disqualification from the event.",
      "Participants must maintain decorum and follow all instructions issued by the coordinators throughout the event.",
      "Team size must strictly adhere to the limits specified for each event without exception."
    ];
  
    /**
     * Opens the rules modal for a specific event card.
     */
    function openModalForEvent(card) {
      const name = card.getAttribute("data-event-name") || "Event";
      const category = card.getAttribute("data-event-category") || "Event";
      const size = card.getAttribute("data-team-size") || "Refer to event description";
  
      eventNameEl.textContent = name;
      categoryEl.textContent = category;
      teamSizeEl.textContent = size;
  
      // Clear and re-render rules
      rulesListEl.innerHTML = "";
      genericRules.forEach((rule) => {
        const li = document.createElement("li");
        li.textContent = rule;
        rulesListEl.appendChild(li);
      });
  
      // Slight delay lets transition feel smoother if needed
      requestAnimationFrame(() => {
        modalBackdrop.classList.add("is-open");
      });
  
      document.body.style.overflow = "hidden";
    }
  
    /**
     * Closes the modal with fade-out animation.
     */
    function closeModal() {
      modalBackdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  
    // Click handlers for event cards and "View Rules" buttons
    const eventCards = document.querySelectorAll(".event-card");
  
    eventCards.forEach((card) => {
      // Whole card clickable
      card.addEventListener("click", (e) => {
        // If click originated on button, prevent duplicate open logic later
        if (
          e.target instanceof HTMLElement &&
          e.target.closest(".rules-btn")
        ) {
          openModalForEvent(card);
          return;
        }
        openModalForEvent(card);
      });
  
      // Ensure small "View Rules" button still works if event bubbling is changed
      const rulesBtn = card.querySelector(".rules-btn");
      if (rulesBtn) {
        rulesBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openModalForEvent(card);
        });
      }
    });
  
    // Modal close interactions
    closeButton.addEventListener("click", () => {
      closeModal();
    });
  
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });
  
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
        closeModal();
      }
    });
  
    /**
     * Cursor-based spotlight effect
     */
    document.addEventListener("pointermove", (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      spotlight.style.setProperty("--mouse-x", `${x * 100}%`);
      spotlight.style.setProperty("--mouse-y", `${y * 100}%`);
    });
  
    /**
     * Minimal particle background using canvas.
     * Lightweight neon particles drifting diagonally to enhance the tech vibe.
     */
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");
  
    let particles = [];
    const particleCount = 70;
  
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
  
    function createParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2.2 + 0.6,
          speedX: (Math.random() * 0.4 + 0.1) * (Math.random() > 0.5 ? 1 : -1),
          speedY: Math.random() * 0.6 + 0.18,
          alpha: Math.random() * 0.6 + 0.2,
          colorType: Math.random() > 0.5 ? "blue" : "orange"
        });
      }
    }
  
    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  
      particles.forEach((p) => {
        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius * 4
        );
  
        if (p.colorType === "blue") {
          gradient.addColorStop(0, `rgba(52, 179, 255, ${p.alpha})`);
          gradient.addColorStop(1, "rgba(52, 179, 255, 0)");
        } else {
          gradient.addColorStop(0, `rgba(255, 138, 60, ${p.alpha})`);
          gradient.addColorStop(1, "rgba(255, 138, 60, 0)");
        }
  
        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fill();
  
        // Soft trail line
        ctx.beginPath();
        ctx.strokeStyle =
          p.colorType === "blue"
            ? `rgba(52, 179, 255, ${p.alpha * 0.4})`
            : `rgba(255, 138, 60, ${p.alpha * 0.4})`;
        ctx.lineWidth = 0.6;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.speedX * 30, p.y - p.speedY * 30);
        ctx.stroke();
      });
    }
  
    function updateParticles() {
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
  
        // Wrap around edges
        if (p.y - p.radius > canvas.height) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x - p.radius > canvas.width) {
          p.x = -10;
        }
        if (p.x + p.radius < 0) {
          p.x = canvas.width + 10;
        }
      });
    }
  
    function animate() {
      updateParticles();
      drawParticles();
      requestAnimationFrame(animate);
    }
  
    createParticles();
    animate();
  });