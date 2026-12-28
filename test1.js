const gate = document.getElementById("intro-gate");

function dismissIntro() {
  if (!gate || gate.classList.contains("is-leaving")) return;
  gate.classList.add("is-leaving");

  setTimeout(() => {
    gate.classList.add("is-hidden");
  }, 500);
}

if (gate) {
  gate.addEventListener("click", dismissIntro);
  gate.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") dismissIntro();
  });
}

function openModal(modal, triggerBtn) {
  modal.classList.remove("is-closing");
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");

  requestAnimationFrame(() => {
    modal.classList.add("is-open");

    modal.querySelectorAll("video").forEach((vid) => {
      vid.play().catch(() => {});
    });
  });

  if (triggerBtn) triggerBtn.setAttribute("aria-expanded", "true");

  const closeBtn = modal.querySelector(".body1-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal.classList.contains("is-open") || modal.classList.contains("is-closing")) return;

  modal.querySelectorAll("video").forEach((vid) => {
    vid.pause();
    vid.currentTime = 0;
  });

  modal.classList.remove("is-open");
  modal.classList.add("is-closing");
  modal.setAttribute("aria-hidden", "true");

  const triggerBtn = document.querySelector(`[aria-controls="${modal.id}"]`);
  if (triggerBtn) {
    triggerBtn.setAttribute("aria-expanded", "false");
    triggerBtn.focus();
  }

  setTimeout(() => {
    if (!modal.classList.contains("is-closing")) return;
    modal.classList.remove("is-closing");
    modal.hidden = true;
  }, 420);
}

document.querySelectorAll(".body1-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById(btn.getAttribute("aria-controls"));
    if (modal) openModal(modal, btn);
  });
});

document.querySelectorAll(".body1-close").forEach((closeBtn) => {
  closeBtn.addEventListener("click", () => {
    const modal = closeBtn.closest(".body1");
    if (modal) closeModal(modal);
  });
});

document.querySelectorAll(".body1").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(modal);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const openModalEl = document.querySelector(".body1.is-open");
    if (openModalEl) closeModal(openModalEl);
  }
});

const nawngSlides = Array.from(document.querySelectorAll(".nawng.ni.mam .nawng-slide"));
let nawngIndex = 0;

if (nawngSlides.length > 1) {
  setInterval(() => {
    let nextIndex = Math.floor(Math.random() * nawngSlides.length);
    if (nextIndex === nawngIndex) {
      nextIndex = (nawngIndex + 1) % nawngSlides.length;
    }

    nawngSlides[nawngIndex].classList.remove("is-active");
    nawngSlides[nextIndex].classList.add("is-active");
    nawngIndex = nextIndex;
  }, 3000);
}

const homeBtn = document.getElementById("home-btn");

if (homeBtn && gate) {
  homeBtn.addEventListener("click", () => {
    document.querySelectorAll(".body1.is-open").forEach((modal) => {
      closeModal(modal);
    });

    gate.hidden = false;
    gate.classList.remove("is-hidden", "is-leaving");

    gate.querySelectorAll(".card-img").forEach((img) => {
      img.style.animation = "none";
      void img.offsetWidth;
      img.style.animation = "";
    });
  });
}

const body6Video = document.querySelector("#body6 video");
if (body6Video) {
  body6Video.addEventListener("error", () => {
    console.log("Video error code:", body6Video.error?.code, body6Video.currentSrc);
  });
}