let map;
let marker;
let circleLayer;

const COORDENADAS_ANTIOQUIA = {
  'Medellin, CO': { lat: 6.2442, lon: -75.5812, nombre: 'Medellín' },
  'Rionegro, CO': { lat: 6.1551, lon: -75.3737, nombre: 'Rionegro' },
  'Envigado, CO': { lat: 6.1672, lon: -75.5828, nombre: 'Envigado' },
  'Itagui, CO': { lat: 6.1846, lon: -75.5991, nombre: 'Itagüí' },
  'Bello, CO': { lat: 6.3373, lon: -75.5579, nombre: 'Bello' },
  'Sabaneta, CO': { lat: 6.1515, lon: -75.6166, nombre: 'Sabaneta' },
  'Apartado, CO': { lat: 7.8829, lon: -76.6258, nombre: 'Apartadó' },
  'Caucasia, CO': { lat: 7.9865, lon: -75.1935, nombre: 'Caucasia' },
  'Puerto Berrio, CO': { lat: 6.4919, lon: -74.4029, nombre: 'Puerto Berrío' },
  'Santa Fe de Antioquia, CO': { lat: 6.5568, lon: -75.8281, nombre: 'Santa Fe de Antioquia' }
};

const initMap = (lat = 6.2442, lon = -75.5812) => {
  map = L.map('map', { 
    zoomControl: false,
    attributionControl: false 
  }).setView([lat, lon], 12);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    subdomains: 'abcd'
  }).addTo(map);

  L.control.zoom({ position: 'bottomright' }).addTo(map);
};

const generarClimaSimulado = (nombreCiudad) => {
  const esExtremoFrio = Math.random() < 0.5;

  if (esExtremoFrio) {
    const tempFria = Math.floor(Math.random() * (14 - 8 + 1)) + 8;
    return {
      nombre: nombreCiudad,
      pais: 'CO',
      temp: tempFria,
      sensacion: tempFria - 2,
      humedad: Math.floor(Math.random() * (98 - 85 + 1)) + 85,
      descripcion: 'Lluvia torrencial y tormenta eléctrica',
      condicion: 'Rain',
      claseTexto: 'clima-frio',
      claseBadge: 'badge-frio',
      colorHex: '#38bdf8',
      estado: '🌧️ Lloviendo / Frío Intenso'
    };
  } else {
    const tempAlta = Math.floor(Math.random() * (38 - 31 + 1)) + 31;
    return {
      nombre: nombreCiudad,
      pais: 'CO',
      temp: tempAlta,
      sensacion: tempAlta + 3,
      humedad: Math.floor(Math.random() * (45 - 30 + 1)) + 30,
      descripcion: 'Cielo despejado con radiación solar alta',
      condicion: 'Clear',
      claseTexto: 'clima-extremo',
      claseBadge: 'badge-extremo',
      colorHex: '#ef4444',
      estado: '🔥 Ola de Calor / Muy Caliente'
    };
  }
};

const procesarBusquedaClima = (queryCiudad) => {
  let coords = COORDENADAS_ANTIOQUIA[queryCiudad];
  let nombreDisplay = queryCiudad;

  if (coords) {
    nombreDisplay = coords.nombre;
  } else {
    coords = { 
      lat: 6.2442 + (Math.random() - 0.5) * 0.1, 
      lon: -75.5812 + (Math.random() - 0.5) * 0.1 
    };
  }

  const datosSimulados = generarClimaSimulado(nombreDisplay);
  renderizarInterfaz(datosSimulados, coords.lat, coords.lon);
};

const renderizarInterfaz = (datos, lat, lon) => {
  const contenedor = document.getElementById('resultadoClima');
  contenedor.innerHTML = `
    <h2>${datos.nombre}, ${datos.pais}</h2>
    <div class="temp-large ${datos.claseTexto}">${datos.temp}°C</div>
    <div class="status-badge ${datos.claseBadge}">${datos.estado}</div>
    <p style="text-transform: capitalize; color: #d1d5db; font-size: 0.95rem;">${datos.descripcion}</p>

    <div class="details-grid">
      <div class="detail-item">
        <span>Sensación</span>
        <strong>${datos.sensacion}°C</strong>
      </div>
      <div class="detail-item">
        <span>Humedad</span>
        <strong>${datos.humedad}%</strong>
      </div>
    </div>
  `;

  map.flyTo([lat, lon], 13, { duration: 1.5 });

  if (marker) map.removeLayer(marker);
  if (circleLayer) map.removeLayer(circleLayer);

  circleLayer = L.circle([lat, lon], {
    color: datos.colorHex,
    fillColor: datos.colorHex,
    fillOpacity: 0.25,
    radius: 3500
  }).addTo(map);

  marker = L.circleMarker([lat, lon], {
    color: '#ffffff',
    fillColor: datos.colorHex,
    fillOpacity: 1,
    radius: 8,
    weight: 2
  }).addTo(map);
};

document.getElementById('btnBuscar').addEventListener('click', () => {
  const ciudad = document.getElementById('ciudadInput').value.trim();
  if (ciudad) procesarBusquedaClima(ciudad);
});

document.getElementById('ciudadInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const ciudad = document.getElementById('ciudadInput').value.trim();
    if (ciudad) procesarBusquedaClima(ciudad);
  }
});

document.getElementById('selectAntioquia').addEventListener('change', (e) => {
  if (e.target.value) {
    document.getElementById('ciudadInput').value = '';
    procesarBusquedaClima(e.target.value);
  }
});

window.addEventListener('load', () => {
  initMap();
  procesarBusquedaClima('Medellin, CO');
});