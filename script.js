/* ============================================================
   Barra de Cinamon Central — JavaScript UI/UX
   • Botones magnéticos
   • Split text con stagger
   • Partículas interactivas
   • Menú móvil
   Hecho para Linux · Powered by agdala 2026
   ============================================================ */

(function () {
  "use strict";

  // ---------- Split Text ----------
  function initSplitText() {
    const words = document.querySelectorAll(".word");

    words.forEach((word, wordIndex) => {
      const text = word.textContent.trim();
      word.innerHTML = "";

      text.split("").forEach((char, charIndex) => {
        const span = document.createElement("span");
        span.textContent = char === " " ? "\u00A0" : char;
        span.style.display = "inline-block";

        // Stagger: palabra + letra
        const delay = (wordIndex * 60 + charIndex * 40) * 1.15;
        span.style.transition = `transform 700ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms, opacity 700ms ease ${delay}ms`;
        span.style.transform = "translateY(100%)";
        span.style.opacity = "0";

        word.appendChild(span);
      });

      // Disparar animación tras un pequeño respiro
      setTimeout(() => {
        const spans = word.querySelectorAll("span");
        spans.forEach((s) => {
          s.style.transform = "translateY(0)";
          s.style.opacity = "1";
        });
      }, 100);
    });
  }

  // ---------- Botones magnéticos ----------
  function initMagneticButtons() {
    const magnets = document.querySelectorAll(".magnetic");

    magnets.forEach((magnet) => {
      magnet.addEventListener("mousemove", (e) => {
        const rect = magnet.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        magnet.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
      });

      magnet.addEventListener("mouseleave", () => {
        magnet.style.transform = "translate(0, 0)";
      });

      magnet.addEventListener("mousedown", () => {
        magnet.style.transform = "scale(0.95)";
      });

      magnet.addEventListener("mouseup", () => {
        magnet.style.transform = "";
      });
    });
  }

  // ---------- Partículas ----------
  function initParticles() {
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");

    let width, height;
    let particles = [];
    const particleCount = 70;
    const mouse = { x: null, y: null };

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    window.addEventListener("resize", resize);
    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );
    window.addEventListener(
      "mouseout",
      () => {
        mouse.x = null;
        mouse.y = null;
      },
      { passive: true }
    );

    class Particle {
      constructor() {
        this.init();
      }

      init() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.size = Math.random() * 1.6 + 0.4;
        this.alpha = Math.random() * 0.6 + 0.1;
        this.color = Math.random() > 0.5 ? "#8b5cf6" : "#06b6d4";
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Rebote en bordes
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Atracción suave al ratón
        if (mouse.x != null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            const force = (180 - dist) / 180;
            this.vx += (dx / dist) * force * 0.05;
            this.vy += (dy / dist) * force * 0.05;
          }
        }

        // Limitar velocidad
        const speed = Math.hypot(this.vx, this.vy);
        if (speed > 1.2) {
          this.vx = (this.vx / speed) * 1.2;
          this.vy = (this.vy / speed) * 1.2;
        }
      }

      draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticlesArray() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Líneas entre partículas cercanas
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle =
              dist < 60 ? "rgba(139, 92, 246, 0.25)" : "rgba(139, 92, 246, 0.08)";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    }

    resize();
    initParticlesArray();
    animate();
  }

  // ---------- Menú móvil ----------
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");

    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Copiar comando de ejecución ----------
  function copyCommand(btn) {
    const code = btn.parentElement.querySelector("code");
    const text = code.textContent;
    navigator.clipboard.writeText(text).then(() => {
      const original = btn.textContent;
      btn.textContent = "✓ Copiado";
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    });
  }

  // ---------- Inicialización ----------
  document.addEventListener("DOMContentLoaded", () => {
    initSplitText();
    initMagneticButtons();
    initParticles();
    initMobileNav();
  });
})();
