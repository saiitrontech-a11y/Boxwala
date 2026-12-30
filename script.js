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

  // Hero slider
  const slider = document.querySelector(".hero-slider");
  if (slider) {
    const slides = slider.querySelectorAll(".slide");
    const dots = slider.querySelectorAll(".dot");
    const prevBtn = slider.querySelector(".slider-arrow.prev");
    const nextBtn = slider.querySelector(".slider-arrow.next");
    const progress = slider.querySelector(".slider-progress");
    const intervalMs = 5000;
    let current = 0, elapsed = 0, paused = false;

    const showSlide = (idx) => {
      current = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
      elapsed = 0;
      if (progress) progress.style.width = "0%";
    };
    prevBtn?.addEventListener("click", () => showSlide(current - 1));
    nextBtn?.addEventListener("click", () => showSlide(current + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));
    slider.addEventListener("mouseenter", () => (paused = true));
    slider.addEventListener("mouseleave", () => (paused = false));

    setInterval(() => {
      if (paused) return;
      elapsed += 100;
      if (progress) progress.style.width = `${Math.min((elapsed / intervalMs) * 100, 100)}%`;
      if (elapsed >= intervalMs) showSlide(current + 1);
    }, 100);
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