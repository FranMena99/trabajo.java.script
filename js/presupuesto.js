
const form = document.getElementById("formPresupuesto");
const producto = document.getElementById("producto");
const plazo = document.getElementById("plazo");
const extras = document.querySelectorAll(".extra");
const presupuestoFinal = document.getElementById("presupuestoFinal");
const mensaje = document.getElementById("mensaje");

// Cálculo del presupuesto en tiempo real
function calcularPresupuesto() {
  let total = 0;
  const productoBase = parseFloat(producto.value) || 0;
  total += productoBase;

  extras.forEach(extra => {
    if (extra.checked) total += parseFloat(extra.value);
  });

  // Descuento según el plazo: más plazo = más descuento
  const meses = parseInt(plazo.value) || 0;
  if (meses > 6) total *= 0.9;  // 10% de descuento si el plazo > 6 meses
  if (meses > 12) total *= 0.8; // 20% de descuento si el plazo > 12 meses

  presupuestoFinal.value = total.toFixed(2);
}

producto.addEventListener("change", calcularPresupuesto);
plazo.addEventListener("input", calcularPresupuesto);
extras.forEach(extra => extra.addEventListener("change", calcularPresupuesto));

// Validación de datos de contacto
function validarDatosContacto() {
  const nombre = document.getElementById("nombre").value.trim();
  const apellidos = document.getElementById("apellidos").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const email = document.getElementById("email").value.trim();

  const nombreOk = /^[A-Za-zÁÉÍÓÚáéíóúñÑ]+$/.test(nombre) && nombre.length <= 15;
  const apellidosOk = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/.test(apellidos) && apellidos.length <= 40;
  const telefonoOk = /^[0-9]{9}$/.test(telefono);
  const emailOk = /^[\w._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);

  return nombreOk && apellidosOk && telefonoOk && emailOk;
}

form.addEventListener("submit", function(e) {
  console.log("Formulario enviado");
  e.preventDefault();

  const condiciones = document.getElementById("condiciones");

  if (!validarDatosContacto()) {
    alert("❌ Por favor, revisa tus datos de contacto. Todos los campos son obligatorios y deben ser correctos.");
    return;
  }

  if (!producto.value || !plazo.value) {
    alert("❌ Debes seleccionar un producto y un plazo de entrega.");

    return;
  }

  if (!condiciones.checked) {
    alert("❌ Debes aceptar las condiciones antes de enviar.");
    return;
  }

  alert("✅ Formulario enviado correctamente. Presupuesto total: " + presupuestoFinal.value + " € \nNos pondremos en contacto contigo pronto.");
  mensaje.style.color = "green";
  form.reset();
  presupuestoFinal.value = "0";
});
