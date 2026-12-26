const TELEFONO = "56932399403";
const listCard = [
  {
    id: 1,
    title: 'Traslado en ciudad',
    icon: ['fa-regular', 'fa-clock'],
    description: 'Desplazamiento cómodo, seguro dentro de la ciudad, directo y sin tarifa sorpresa. tu auto de confianza para el día a día'
  },
  {
    id: 2,
    title: 'Traslado en aeropuerto',
    icon: ['fa-solid', 'fa-plane-up'],
    description: 'Puntual, cómodo y directo, desde tu puerta al Aeropuerto, ida o vuelta, con espacio para tu equipaje, aire acondicionado y sin estrés ni esperas'
  },
  {
    id: 3,
    title: 'Viajes en la región',
    icon: ['fa-solid', 'fa-route'],
    description: 'Servicio de traslado privado y ejecutivo desde Iquique hacia toda la región de Tarapacá y ciuadades aledañas, en vehículo climatizado, puerta a puerta y con atención personalizada a tu horario.'
  },
  {
    id: 4,
    title: 'Encargos y Delivery',
    icon: ['fa-solid', 'fa-truck-arrow-right'],
    description: 'Servicio de encargo y delivery privado y directo en Iquique, Alto Hospicio y toda la región de Tarapacá. Retiros y entregas puerta a puerta, con toda la discreción, puntualidad y cuidado de tus paquetes, documentos o compras.'
  },

]

document.getElementById("btn-whatsapp").addEventListener('click', () => {
  const mensaje = encodeURIComponent("Hola Marco, quiero consultar por un viaje.");
  window.open(`https://wa.me/${TELEFONO}?text=${mensaje}`, "_blank");
})
document.getElementById("btnWhatsapp").addEventListener('click', () => {
  const mensaje = encodeURIComponent("Hola Marco, quiero consultar por un viaje.");
  window.open(`https://wa.me/${TELEFONO}?text=${mensaje}`, "_blank");
})
document.getElementById("btn-llamar").addEventListener('click', () => {
  window.location.href = `tel:+${TELEFONO}`;
})
document.getElementById("btnLlamar").addEventListener('click', () => {
  window.location.href = `tel:+${TELEFONO}`;
})


// Funcionalidades de Card Emergente
const emergente = document.getElementById('emergente')
const icon = emergente.firstElementChild.firstElementChild.firstElementChild.firstElementChild.firstElementChild
const title = emergente.firstElementChild.firstElementChild.lastElementChild
const description = emergente.firstElementChild.children[1]

function rellenarEmergente(id) {
  icon.classList.value = listCard[id-1].icon.join(' ')
  title.textContent = listCard[id-1].title
  description.textContent = listCard[id-1].description
  emergente.classList.toggle('active')
}

document.getElementById("cardCiudad").addEventListener('click', () => {
  rellenarEmergente(1)
})
document.getElementById("cardAeropuerto").addEventListener('click', () => {
  rellenarEmergente(2)
})
document.getElementById("cardRegion").addEventListener('click', () => {
  rellenarEmergente(3)
})
document.getElementById("cardEncargo").addEventListener('click', () => {
  rellenarEmergente(4)
})

emergente.addEventListener('click', e => {
  e.stopPropagation()
  emergente.classList.toggle('active')
})

// Light y Dark Mode 

const btnTema = document.getElementById("btnTheme");
const temaGuardado = localStorage.getItem("tema");

if (temaGuardado === "light") {
  document.documentElement.setAttribute("data-theme", "light");
}

btnTema.addEventListener("click", () => {
  const esClaro = document.documentElement.getAttribute("data-theme") === "light";

  if (esClaro) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("tema", "dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("tema", "light");
  }
});