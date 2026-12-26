const TELEFONO = "56932399403";
const listCard = [
  {
    id: 1,
    title: 'Traslado en ciudad',
    icon: ['fa-regular', 'fa-clock'],
    description: 'CIUDAD Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos dicta mollitia optio provident, a ducimus, rem reprehenderit ut adipisci, consequuntur incidunt voluptas deleniti cum quia nisi aut facere corrupti omnis!'
  },
  {
    id: 2,
    title: 'Traslado en aeropuerto',
    icon: ['fa-solid', 'fa-plane-up'],
    description: 'AEROPUERTO Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos dicta mollitia optio provident, a ducimus, rem reprehenderit ut adipisci, consequuntur incidunt voluptas deleniti cum quia nisi aut facere corrupti omnis!'
  },
  {
    id: 3,
    title: 'Viajes en la región',
    icon: ['fa-solid', 'fa-route'],
    description: 'REGION Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos dicta mollitia optio provident, a ducimus, rem reprehenderit ut adipisci, consequuntur incidunt voluptas deleniti cum quia nisi aut facere corrupti omnis!'
  },
  {
    id: 4,
    title: 'Envíos y encargos',
    icon: ['fa-solid', 'fa-truck-arrow-right'],
    description: 'ENCARGOS Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos dicta mollitia optio provident, a ducimus, rem reprehenderit ut adipisci, consequuntur incidunt voluptas deleniti cum quia nisi aut facere corrupti omnis!'
  },

]

document.getElementById("btn-whatsapp").addEventListener('click', () => {
  const mensaje = encodeURIComponent("Hola Marco, quiero consultar por un viaje.");
  window.open(`https://wa.me/${TELEFONO}?text=${mensaje}`, "_blank");
})
document.getElementById("btn-llamar").addEventListener('click', () => {
  window.location.href = `tel:+${TELEFONO}`;
})

// Funcionalidades de Card Emergente
const emergente = document.getElementById('emergente')
const icon = emergente.firstElementChild.firstElementChild.firstElementChild.firstElementChild.firstElementChild
const title = emergente.firstElementChild.firstElementChild.lastElementChild
const description = emergente.firstElementChild.lastElementChild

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
  emergente.classList.toggle('active')
  e.stopPropagation()
})