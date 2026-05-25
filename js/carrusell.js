  
 
// js/carrusell.js

// Mapeando los elementos del DOM
const NOMBRE = document.getElementById("nombre");
const botonAuto = document.getElementById("auto");
const botonInicio = document.getElementById("inicio");
const botonRetroceder = document.getElementById("retroceder");
const botonAvanzar = document.getElementById("avanzar");
const botonFinal = document.getElementById("final");
const IMAGEN = document.getElementById("imagen");
const CARACTERISTICAS = document.getElementById("descripcion");

// Variables de control del carrusel
let indexActual = 0;
let temporizador = null;

// --- FUNCIONES FLECHA ---

// Esta función sí recibe la ciudad específica para saber qué renderizar en el DOM
const mostrarCiudad = (ciudad) => {
  NOMBRE.textContent = ciudad.nombre;
  IMAGEN.src = `imagenes/${ciudad.imagen}`;
  IMAGEN.alt = `Paisaje de ${ciudad.nombre}`;
  
  let contenidoHTML = `<p>${ciudad.descripcion}</p><ul class="list-none list-inside mt-2">`;
  
  ciudad.caracteristicas.forEach(info => {
    contenidoHTML += `<li>${info}</li>`;
  });
  
  contenidoHTML += `</ul>`;
  CARACTERISTICAS.innerHTML = contenidoHTML;
};

// Avanzar: Toma directamente el array 'japon' global
const avanzar = () => {
  indexActual++;
  if (indexActual >= japon.length) {
    indexActual = 0;
  }
  mostrarCiudad(japon[indexActual]);
};

// Retroceder: Toma directamente el array 'japon' global
const retroceder = () => {
  indexActual--;
  if (indexActual < 0) {
    indexActual = japon.length - 1;
  }
  mostrarCiudad(japon[indexActual]);
};

// Ir al inicio: Toma directamente el array 'japon' global
const irInicio = () => {
  indexActual = 0;
  mostrarCiudad(japon[indexActual]);
};

// Ir al final: Toma directamente el array 'japon' global
const irFinal = () => {
  indexActual = japon.length - 1;
  mostrarCiudad(japon[indexActual]);
};

// Lógica del temporizador automático
const pausarAuto = () => {
  if (temporizador !== null) {
    clearInterval(temporizador);
    temporizador = null;
  }
};

const auto = () => {
  if (temporizador === null) {
    temporizador = setInterval(avanzar, 3000);
  } else {
    pausarAuto();
  }
};

// --- ESCUCHADORES DE EVENTOS (LISTENERS) DIRECTOS ---

// Al no necesitar parámetros, los asignamos directamente por su nombre
botonAvanzar.addEventListener("click", avanzar);
botonRetroceder.addEventListener("click", retroceder);
botonInicio.addEventListener("click", irInicio);
botonFinal.addEventListener("click", irFinal);
botonAuto.addEventListener("click", auto);

// Inicialización del carrusel al cargar la página
mostrarCiudad(japon[indexActual]);
