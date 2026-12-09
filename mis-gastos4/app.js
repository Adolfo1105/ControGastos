// Toma el formulario del HTML por su id, para poder usarlo desde acá
const formulario = document.getElementById("formulario");
// Toma la lista desplegable que filtra por categoría
const filtro = document.getElementById("filtro");
// Toma la lista <ul> donde se van a dibujar los gastos
const lista = document.getElementById("lista");
// Toma el <span> donde se escribe el total
const total = document.getElementById("total");

// Lee lo guardado y lo convierte de texto JSON a lista; si no hay nada, usa una lista vacía
let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

// Pone en el campo fecha el día del teléfono ("sv-SE" lo escribe como AAAA-MM-DD)
function ponerFecha() {
  // new Date() es el momento actual según el dispositivo
  formulario.fecha.value = new Date().toLocaleDateString("sv-SE");
} // Fin de ponerFecha

// Dibuja la lista de gastos y calcula el total
function mostrar() {
  // Borra la lista anterior para no repetir gastos
  lista.innerHTML = "";
  // Empieza la suma en cero
  let suma = 0;

  // Recorre los gastos uno por uno; "i" es la posición de cada uno
  gastos.forEach((gasto, i) => {
    // Si hay una categoría elegida y este gasto es de otra, lo saltea
    if (filtro.value && gasto.categoria !== filtro.value) return;
    // Agrega el monto de este gasto a la suma
    suma += gasto.monto;

    // Crea un elemento de lista <li> para el gasto
    const item = document.createElement("li");
    // Escribe dentro la fecha, la categoría y el monto
    item.textContent = `${gasto.fecha} - ${gasto.categoria}: $${gasto.monto}`;

    // Crea el botón para borrar
    const boton = document.createElement("button");
    // Le pone el ícono de papelera
    boton.textContent = "🗑️";
    // Indica qué hacer cuando se toca el botón
    boton.onclick = () => {
      // Pide confirmación; si se cancela, no hace nada
      if (!confirm("¿Borrar este gasto?")) return;
      // Quita 1 elemento de la lista en la posición "i"
      gastos.splice(i, 1);
      // Guarda la lista ya sin ese gasto
      guardar();
    }; // Fin de la acción del botón

    // Mete el botón dentro del <li>
    item.append(boton);
    // Mete el <li> dentro de la lista de la página
    lista.append(item);
  }); // Fin del recorrido

  // Escribe el total con dos decimales como máximo y formato argentino
  total.textContent = suma.toLocaleString("es-AR", { maximumFractionDigits: 2 });
} // Fin de mostrar

// Guarda los datos y actualiza la pantalla
function guardar() {
  // Convierte la lista a texto JSON y la guarda en el navegador con el nombre "gastos"
  localStorage.setItem("gastos", JSON.stringify(gastos));
  // Vuelve a dibujar para que se vea el cambio
  mostrar();
} // Fin de guardar

// Se ejecuta al enviar el formulario (botón "Agregar")
formulario.onsubmit = (evento) => {
  // Evita que la página se recargue, que es lo que hace un formulario por defecto
  evento.preventDefault();
  // Agrega un gasto nuevo al final de la lista
  gastos.push({
    // Monto convertido de texto a número, para poder sumarlo
    monto: Number(formulario.monto.value),
    // Categoría elegida
    categoria: formulario.categoria.value,
    // Fecha elegida
    fecha: formulario.fecha.value
  }); // Fin del gasto nuevo
  // Guarda y actualiza la pantalla
  guardar();
  // Vacía el formulario
  formulario.reset();
  // Vuelve a poner la fecha de hoy, porque reset() la borra
  ponerFecha();
}; // Fin del envío

// Cuando se cambia la categoría del filtro, vuelve a dibujar
filtro.onchange = mostrar;

// Al abrir la app, coloca la fecha de hoy
ponerFecha();
// Al abrir la app, muestra los gastos ya guardados
mostrar();

// Si el navegador admite service workers, registra sw.js para que funcione como PWA
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
