document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "919158000916";
  const buildWaUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  const waFloat = document.querySelector(".whatsapp-float");
  if (waFloat) {
    waFloat.href = buildWaUrl("Hello Boxwala Team, I would like a packaging quote.");
    waFloat.target = "_blank";
    waFloat.rel = "noopener noreferrer";
  }
  document.querySelectorAll(".wa-inquiry").forEach((link) => {
    const product = link.dataset.product || "Custom Packaging";
    link.href = buildWaUrl(`Hello Boxwala Team, I need a quote for ${product}.`);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  const menuBtn = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  // New homepage hero slider
  const slider = document.querySelector(".hero-v2");
  if (slider) {
    const slides = Array.from(slider.querySelectorAll(".hero-slide"));
    const dots = Array.from(slider.querySelectorAll(".hero-dot"));
    const prevBtn = slider.querySelector(".hero-prev");
    const nextBtn = slider.querySelector(".hero-next");
    const currentLabel = slider.querySelector(".hero-current");
    let current = 0;
    let timer;
    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
      if (currentLabel) currentLabel.textContent = String(current + 1).padStart(2, "0");
    };
    const restart = () => {
      clearInterval(timer);
      timer = setInterval(() => showSlide(current + 1), 5600);
    };
    prevBtn?.addEventListener("click", () => { showSlide(current - 1); restart(); });
    nextBtn?.addEventListener("click", () => { showSlide(current + 1); restart(); });
    dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restart(); }));
    slider.addEventListener("mouseenter", () => clearInterval(timer));
    slider.addEventListener("mouseleave", restart);
    slider.addEventListener("focusin", () => clearInterval(timer));
    slider.addEventListener("focusout", restart);
    showSlide(0);
    restart();
  }

  // Catalog filter, search, sort
  const grid = document.querySelector(".product-grid[data-catalog]");
  if (grid) {
    const cards = Array.from(grid.querySelectorAll(".product-card[data-category]"));
    const filterBtns = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("productSearch");
    const sortSelect = document.getElementById("productSort");
    let activeCategory = "all";

    const applyCatalog = () => {
      const q = (searchInput?.value || "").trim().toLowerCase();
      const sortMode = sortSelect?.value || "default";
      const sorted = [...cards].sort((a, b) => {
        if (sortMode === "az") return a.dataset.title.localeCompare(b.dataset.title);
        if (sortMode === "za") return b.dataset.title.localeCompare(a.dataset.title);
        return 0;
      });
      sorted.forEach((c) => grid.appendChild(c));
      cards.forEach((card) => {
        const matchCat = activeCategory === "all" || card.dataset.category === activeCategory;
        const text = `${card.dataset.title} ${card.dataset.desc} ${card.dataset.catLabel}`.toLowerCase();
        card.style.display = matchCat && (!q || text.includes(q)) ? "block" : "none";
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === activeCategory));
        applyCatalog();
      });
    });
    searchInput?.addEventListener("input", applyCatalog);
    sortSelect?.addEventListener("change", applyCatalog);
  }

  // Lightbox modal
  const modal = document.getElementById("productModal");
  if (modal) {
    const mImg = document.getElementById("modalImg");
    const mCat = document.getElementById("modalCat");
    const mTitle = document.getElementById("modalTitle");
    const mDesc = document.getElementById("modalDesc");
    const mSpecs = document.getElementById("modalSpecs");
    const mWa = document.getElementById("modalWaBtn");
    const mClose = modal.querySelector(".modal-close");

    document.querySelectorAll(".open-modal").forEach((el) => {
      el.addEventListener("click", () => {
        const card = el.closest(".product-card");
        if (!card) return;
        mImg.src = card.dataset.img;
        mImg.alt = card.dataset.title;
        mCat.textContent = card.dataset.catLabel || "Packaging";
        mTitle.textContent = card.dataset.title;
        mDesc.textContent = card.dataset.desc;
        mSpecs.textContent = card.dataset.specs || "";
        if (mWa) {
          mWa.href = buildWaUrl(`Hello Boxwala Team, I want a quote for ${card.dataset.title}.`);
          mWa.target = "_blank";
          mWa.rel = "noopener noreferrer";
        }
        modal.classList.add("open");
      });
    });
    const closeModal = () => modal.classList.remove("open");
    mClose?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Director audio brief
  const audioBox = document.getElementById("directorAudioBox");
  if (audioBox) {
    const playBtn = document.getElementById("directorPlayBtn");
    const statusText = document.getElementById("directorAudioStatus");
    const wave = audioBox.querySelector(".waveform");
    if (wave && !wave.children.length) {
      for (let i = 0; i < 24; i++) {
        const bar = document.createElement("span");
        bar.className = "wave-bar";
        wave.appendChild(bar);
      }
    }
    const messageText =
      "Welcome to Boxwala. We are committed to providing trustworthy packaging services that meet strict industry standards for strength, consistency, and timely delivery.";
    const stopSpeech = () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      audioBox.classList.remove("playing");
      if (playBtn) playBtn.textContent = "▶";
      if (statusText) statusText.textContent = "Ready • ~14 sec Director Voice Brief";
    };
    playBtn?.addEventListener("click", () => {
      if (audioBox.classList.contains("playing")) return stopSpeech();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(messageText);
        utter.rate = 0.98;
        utter.onstart = () => {
          audioBox.classList.add("playing");
          playBtn.textContent = "❚❚";
          if (statusText) statusText.textContent = "Playing Director Voice Brief…";
        };
        utter.onend = stopSpeech;
        utter.onerror = stopSpeech;
        window.speechSynthesis.speak(utter);
      }
    });
  }
(() => {
  const modal = document.getElementById("ny2027-modal");
  const canvas = document.getElementById("ny2027-snow");
  const closeBtn = document.getElementById("ny2027-close");
  const ctaBtn = document.getElementById("ny2027-cta");

  if (!modal || !canvas) return;

  const ctx = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flakes = [];
  let rafId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFlakes() {
    const count = Math.min(120, Math.max(40, Math.floor(window.innerWidth / 12)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.5 + Math.random() * 3,
      speedY: 0.7 + Math.random() * 1.6,
      drift: (Math.random() - 0.5) * 0.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.45 + Math.random() * 0.55,
    }));
  }

  function drawSnow() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const f of flakes) {
      f.phase += 0.02;
      f.y += f.speedY;
      f.x += f.drift + Math.sin(f.phase) * 0.35;

      if (f.y > window.innerHeight + 10) {
        f.y = -10;
        f.x = Math.random() * window.innerWidth;
      }
      if (f.x > window.innerWidth + 10) f.x = -10;
      if (f.x < -10) f.x = window.innerWidth + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(drawSnow);
  }

  function openModal() {
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("is-open"));
    if (!prefersReducedMotion && ctx) {
      resizeCanvas();
      createFlakes();
      drawSnow();
    }
  }

  function closeModal() {
    modal.classList.remove("is-open");
    if (rafId) cancelAnimationFrame(rafId);
    window.setTimeout(() => {
      modal.hidden = true;
    }, 250);
  }

  closeBtn?.addEventListener("click", closeModal);
  ctaBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
  window.addEventListener("resize", () => {
    if (!modal.hidden && !prefersReducedMotion) resizeCanvas();
  });

  window.addEventListener("DOMContentLoaded", () => {
    // Optional: gate with sessionStorage if you only want it once per tab session
    window.setTimeout(openModal, 350);
  });
})();
  // Quote form -> WhatsApp
  const form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name")?.value || "";
      const phone = document.getElementById("phone")?.value || "";
      const product = document.getElementById("product")?.value || "";
      const details = document.getElementById("details")?.value || "";
      const status = document.getElementById("formStatus");
      if (status) status.style.display = "block";
      window.open(
        buildWaUrl(`Quote Inquiry\nName: ${name}\nPhone: ${phone}\nCategory: ${product}\nDetails: ${details}`),
        "_blank",
        "noopener,noreferrer"
      );
      form.reset();
    });
  }
});