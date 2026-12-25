const tabLinks = document.querySelectorAll(".tab-links");
const tabContents = document.querySelectorAll(".tab-contents");

tabLinks.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabLinks.forEach((t) => {
      t.classList.remove("active-link");
      t.setAttribute("aria-selected", "false");
    });
    tabContents.forEach((c) => c.classList.remove("active-tab"));
    tab.classList.add("active-link");
    tab.setAttribute("aria-selected", "true");
    document
      .getElementById(tab.getAttribute("aria-controls"))
      .classList.add("active-tab");
  });
});

const sidemenu = document.getElementById("sidemenu");
const botonAbrir = document.querySelector(".menu-abrir");

function abrirMenu() {
  sidemenu.classList.add("abierto");
  botonAbrir.setAttribute("aria-expanded", "true");
}

function cerrarMenu() {
  sidemenu.classList.remove("abierto");
  botonAbrir.setAttribute("aria-expanded", "false");
}

botonAbrir.addEventListener("click", abrirMenu);
document.querySelector(".menu-cerrar").addEventListener("click", cerrarMenu);
sidemenu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", cerrarMenu));

const form = document.getElementById("contactForm");
const estadoEnvio = document.getElementById("estado-envio");
const botonEnviar = form.querySelector("button[type=submit]");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  botonEnviar.disabled = true;
  botonEnviar.textContent = "Enviando...";
  estadoEnvio.className = "estado-envio";
  estadoEnvio.textContent = "";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.message);
    window.amirTrack?.("generate_lead", "portfolio_form");
    form.reset();
    estadoEnvio.classList.add("ok");
    estadoEnvio.textContent =
      "¡Gracias! Tu mensaje se envió correctamente. Te responderé a la brevedad.";
  } catch {
    estadoEnvio.classList.add("error");
    estadoEnvio.textContent =
      "No se pudo enviar. Probá de nuevo o escribime por WhatsApp.";
  } finally {
    botonEnviar.disabled = false;
    botonEnviar.textContent = "Enviar";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sidemenu.classList.contains("abierto")) {
    cerrarMenu();
    botonAbrir.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!sidemenu.contains(event.target) && !botonAbrir.contains(event.target))
    cerrarMenu();
});
tabLinks.forEach((tab, index) => {
  tab.tabIndex = index === 0 ? 0 : -1;
  tab.addEventListener("click", () => {
    tabLinks.forEach((item) => {
      item.tabIndex = item === tab ? 0 : -1;
    });
  });
  tab.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabLinks.length;
    if (event.key === "ArrowLeft")
      next = (index - 1 + tabLinks.length) % tabLinks.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabLinks.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      tabLinks[next].click();
      tabLinks[next].focus();
    }
  });
});
