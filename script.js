// ===== Step 3: Základní interaktivita – hamburger a smooth scroll =====
function toggleMenu() {
    const nav = document.getElementById("primary-nav");
    const btn = document.querySelector(".nav-toggle");
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  }
  
  document.querySelector(".nav-toggle").addEventListener("click", toggleMenu);
  
  // Hladké rolování pro interní odkazy
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length > 1 && document.querySelector(targetId)) {
        e.preventDefault();
        document.querySelector(targetId).scrollIntoView({ behavior: "smooth" });
        // zavři mobilní menu po kliknutí
        if (window.innerWidth <= 768) {
          document.getElementById("primary-nav").classList.remove("is-open");
          document.querySelector(".nav-toggle").setAttribute("aria-expanded", "false");
        }
      }
    });
  });
  
  // Rok ve footeru
  document.getElementById("year").textContent = new Date().getFullYear();
  
  // ===== Step 4: Interaktivita projektů – filtrace =====
  function filterProjects(category) {
    const projects = document.querySelectorAll(".project");
    projects.forEach(proj => {
      if (category === "all" || proj.dataset.category === category) {
        proj.style.display = "";
      } else {
        proj.style.display = "none";
      }
    });
  }
  // Ovládání filtrů
  document.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      filterProjects(btn.getAttribute("data-filter"));
      // vizuálně označ aktivní (volitelné)
      document.querySelectorAll("[data-filter]").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });
  
  // ===== Step 4: Lightbox pro náhled obrázků =====
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  Object.assign(lightbox.style, {
    position: "fixed",
    inset: "0",
    background: "rgba(0,0,0,0.8)",
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "9999"
  });
  lightbox.innerHTML = '<img alt="" style="max-width:90%;max-height:90%">';
  document.body.appendChild(lightbox);
  
  document.querySelectorAll(".project img").forEach(img => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      const lightImg = lightbox.querySelector("img");
      lightImg.src = img.src;
      lightImg.alt = img.alt;
      lightbox.style.display = "flex";
    });
  });
  lightbox.addEventListener("click", () => { lightbox.style.display = "none"; });
  
  // ===== Step 5: Validace formuláře (realtime + při odeslání) =====
  const form = document.querySelector("form");
  if (form) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const msgInput = document.getElementById("message");
  
    function showError(input, message) {
      let err = input.nextElementSibling;
      if (!(err && err.classList && err.classList.contains("error-msg"))) {
        err = document.createElement("div");
        err.className = "error-msg";
        input.insertAdjacentElement("afterend", err);
      }
      err.textContent = message;
    }
    function clearError(input) {
      const err = input.nextElementSibling;
      if (err && err.classList && err.classList.contains("error-msg")) err.remove();
    }
  
    function validateName() {
      if (nameInput.value.trim() === "") { showError(nameInput, "Zadejte své jméno."); return false; }
      clearError(nameInput); return true;
    }
    function validateEmail() {
      const val = emailInput.value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) { showError(emailInput, "Zadejte platný e-mail."); return false; }
      clearError(emailInput); return true;
      }
    function validateMsg() {
      if (msgInput.value.trim() === "") { showError(msgInput, "Zpráva nesmí být prázdná."); return false; }
      clearError(msgInput); return true;
    }
  
    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    msgInput.addEventListener("input", validateMsg);
  
    form.addEventListener("submit", (e) => {
      const ok = [validateName(), validateEmail(), validateMsg()].every(Boolean);
      if (!ok) e.preventDefault();
    });
  }
  