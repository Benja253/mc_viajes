const TELEFONO = "56932399403";

function abrirWhatsApp() {
  const mensaje = encodeURIComponent("Hola Marco, quiero consultar por un viaje.");
  window.open(`https://wa.me/${TELEFONO}?text=${mensaje}`, "_blank");
}

function llamarPorTelefono() {
  window.location.href = `tel:+${TELEFONO}`;
}

document.getElementById("btn-whatsapp").onclick = abrirWhatsApp;
document.getElementById("btn-llamar").onclick = llamarPorTelefono;