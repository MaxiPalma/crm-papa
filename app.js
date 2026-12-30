const formulario = document.getElementById("form-contacto");
const lista = document.getElementById("lista-contactos");
const conQuien = document.getElementById("con-quien");

const contactos = JSON.parse(localStorage.getItem("contactos")) || [];

contactos.forEach(function (contacto, posicion) {
  if (!contacto.id) contacto.id = posicion + 1;
});
localStorage.setItem("contactos", JSON.stringify(contactos));

function mostrarContacto(contacto) {
  const item = document.createElement("li");
  item.textContent = [
    "Nombre: " + contacto.nombre,
    contacto.telefono && "Teléfono: " + contacto.telefono,
    contacto.mail && "Mail: " + contacto.mail
  ].filter(Boolean).join("\n");
  lista.appendChild(item);

  const opcion = document.createElement("option");
  opcion.value = contacto.id;
  opcion.textContent = contacto.nombre;
  conQuien.appendChild(opcion);
}

contactos.forEach(mostrarContacto);

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const contacto = {
    id: Date.now(),
    nombre: document.getElementById("nombre").value.trim(),
    telefono: document.getElementById("telefono").value.trim(),
    mail: document.getElementById("mail").value.trim()
  };

  if (contacto.nombre === "") return;

  contactos.push(contacto);
  localStorage.setItem("contactos", JSON.stringify(contactos));
  mostrarContacto(contacto);

  formulario.reset();
});

const formReunion = document.getElementById("form-reunion");
const listaReuniones = document.getElementById("lista-reuniones");

const reuniones = JSON.parse(localStorage.getItem("reuniones")) || [];

function mostrarReunion(reunion) {
  const nombres = contactos
    .filter(function (contacto) {
      return reunion.participantes.includes(contacto.id);
    })
    .map(function (contacto) {
      return contacto.nombre;
    })
    .join(", ");

  const item = document.createElement("li");
  item.textContent = [reunion.tema, nombres, reunion.fecha, reunion.hora, reunion.lugar, reunion.notas].filter(Boolean).join(" · ");
  listaReuniones.appendChild(item);
}

reuniones.forEach(mostrarReunion);

formReunion.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const reunion = {
    id: Date.now(),
    tema: document.getElementById("tema").value.trim(),
    participantes: Array.from(conQuien.selectedOptions).map(function (opcion) {
      return Number(opcion.value);
    }),
    fecha: document.getElementById("fecha").value,
    hora: document.getElementById("hora").value,
    lugar: document.getElementById("lugar").value.trim(),
    notas: document.getElementById("notas").value.trim()
  };

  if (reunion.tema === "") return;

  reuniones.push(reunion);
  localStorage.setItem("reuniones", JSON.stringify(reuniones));
  mostrarReunion(reunion);

  formReunion.reset();
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}