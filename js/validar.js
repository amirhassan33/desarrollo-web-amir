const form = document.getElementById("contactForm");
const botonEnviar = document.getElementById("boton_enviar");
const estadoEnvio = document.getElementById("estado_envio");
const textoBoton = botonEnviar.textContent;

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo_electronico");
const telefono = document.getElementById("telefono");
const servicio = document.getElementById("servicio");
const comentarios = document.getElementById("comentarios");

const expCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const expTelefono = /^\+?\d{8,15}$/;

function mostrarError(campo, idMensaje, mensaje) {
  document.getElementById(idMensaje).textContent = mensaje;
  campo.classList.toggle("is-invalid", mensaje !== "");
  return mensaje === "";
}

function validarFormulario() {
  const valorCorreo = correo.value.trim();
  const valorTelefono = telefono.value.replace(/[\s()-]/g, "");
  const sinContacto = valorCorreo === "" && valorTelefono === "";

  const resultados = [
    mostrarError(nombre, "validar_nombre",
      nombre.value.trim().length < 2 ? "Ingresá tu nombre" : ""),
    mostrarError(correo, "validar_correo",
      sinContacto ? "Falta un dato de contacto" :
        valorCorreo !== "" && !expCorreo.test(valorCorreo) ? "El correo electrónico no es válido" : ""),
    mostrarError(telefono, "validar_telefono",
      valorTelefono !== "" && !expTelefono.test(valorTelefono) ? "Revisá el número, por ejemplo 11 1234-5678" : ""),
    mostrarError(servicio, "validar_servicio",
      servicio.value === "" ? "Elegí qué necesitás" : ""),
    mostrarError(comentarios, "validar_comentarios",
      comentarios.value.trim().length < 10 ? "Contanos un poco sobre tu idea" : ""),
  ];

  return resultados.every(Boolean);
}

form.setAttribute("novalidate", "");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  estadoEnvio.textContent = "";

  if (!validarFormulario()) {
    const primerError = form.querySelector(".is-invalid");
    if (primerError) primerError.focus();
    return;
  }

  botonEnviar.disabled = true;
  botonEnviar.textContent = "Enviando...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    const result = await response.json();

    if (!response.ok || !result.success) throw new Error(result.message);
    window.amirTrack?.("generate_lead", "contact_form");

    new bootstrap.Modal(document.getElementById("modalExito")).show();
    form.reset();
  } catch (error) {
    estadoEnvio.textContent =
      "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.";
  } finally {
    botonEnviar.disabled = false;
    botonEnviar.textContent = textoBoton;
  }
});
