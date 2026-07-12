function mostrarSeccion(id) {

  let secciones = document.querySelectorAll(".page");

  secciones.forEach(seccion => {
    seccion.classList.remove("activa");
  });

  document.getElementById(id).classList.add("activa");
}


// Mostrar Inicio al abrir la página
mostrarSeccion("inicio");

// formulario con VALIDACIÓN REAL
const form = document.getElementById("contactForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", e => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const mensaje = document.getElementById("mensaje").value;

  if (!nombre || !email || !mensaje) {
    msg.textContent = "❌ Completa todos los campos";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Mensaje enviado correctamente ✔";
  msg.style.color = "lightgreen";

  form.reset();
});


// tema claro/oscuro
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("light");

  themeBtn.innerHTML = document.body.classList.contains("light")
    ? '<i class="bi bi-sun"></i>'
    : '<i class="bi bi-moon"></i>';

});


// mostrar u ocultar bienvenida
function toggleBienvenida() {

  let texto = document.getElementById("bienvenida");
  let boton = document.getElementById("btnInfo");

  if (texto.style.display === "none") {

    texto.style.display = "block";
    boton.innerHTML = "Ocultar info";

  } else {

    texto.style.display = "none";
    boton.innerHTML = "Mostrar info";

  }
}

document.getElementById("bienvenida").style.display = "none";

let secciones = [
  "inicio",
  "sobre",
  "formacion",
  "habilidades",
  "proyectos",
  "contacto"
];

let actual = 0;


function siguienteSeccion() {

  actual++;

  if (actual >= secciones.length) {
    actual = 0;
  }

  mostrarSeccion(secciones[actual]);

}

function actualizarFechaHora() {

  let ahora = new Date();

  let fecha = ahora.toLocaleDateString("es-ES");
  let hora = ahora.toLocaleTimeString("es-ES");

  document.getElementById("fechaHora").innerHTML =
    "Fecha: " + fecha + " | Hora: " + hora;
}


setInterval(actualizarFechaHora, 1000);

actualizarFechaHora();