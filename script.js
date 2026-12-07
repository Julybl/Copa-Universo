
const matches = [
  {
    date: 'VIERNES · 11 DICIEMBRE 2026',
    home: 'Bayern Munich',
    away: 'Real Madrid',
    weather: 'TIERRA DEL OCASO',
    intro: 'Las condiciones de Tierra del Ocaso favorecen la potencia ofensiva y la fuerza de los jugadores, pero dificultan los movimientos rápidos y las acciones técnicas.',
    advantage: '+20% en Tiro y Fuerza.',
    disadvantage: '−20% en Velocidad y Regate.',
    special: 'Las habilidades básicas aumentan un 20% su potencia. Además, el C.D. se reduce en 2.'
  },
  {
    date: 'SÁBADO · 12 DICIEMBRE 2026',
    home: 'Barcelona',
    away: 'Manchester City',
    weather: 'TORMENTA',
    intro: 'La tormenta altera las condiciones del terreno de juego. Los movimientos técnicos y los reflejos se ven favorecidos, mientras que los disparos pierden efectividad.',
    advantage: '+18% en Regate y Reflejos de los porteros.',
    disadvantage: '−20% en Tiro. La estadística de Retención de los porteros queda anulada.',
    special: 'Los controles y pases tienen una probabilidad de éxito de 60/40. Las habilidades de pase que indiquen que siempre son buenas o fáciles de controlar pasan a tener una probabilidad de 80/20.'
  },
  {
    date: 'DOMINGO · 13 DICIEMBRE 2026',
    home: 'Juventus',
    away: 'PSG',
    weather: 'MAR DEL ALBOR',
    intro: 'Las condiciones de Mar del Albor favorecen las acciones técnicas y los reflejos, aunque reducen la capacidad de control del balón y la efectividad de los disparos.',
    advantage: '+20% en Regate y Reflejos.',
    disadvantage: '−20% en C.V. y Tiro.',
    special: 'Las habilidades latentes aumentan un 20% su potencia. Además, las habilidades latentes que se activan mediante porcentajes reciben un 15% adicional de probabilidad de activación.'
  }
];

// Hora de referencia: 21:00 Venezuela (UTC−4).
const zones = [
  {flag:'🇦🇷',country:'Argentina',city:'Buenos Aires',tz:'America/Argentina/Buenos_Aires',region:'latam'},
  {flag:'🇧🇴',country:'Bolivia',city:'La Paz',tz:'America/La_Paz',region:'latam'},
  {flag:'🇧🇷',country:'Brasil',city:'Brasilia',tz:'America/Sao_Paulo',region:'latam'},
  {flag:'🇨🇱',country:'Chile',city:'Santiago',tz:'America/Santiago',region:'latam'},
  {flag:'🇨🇴',country:'Colombia',city:'Bogotá',tz:'America/Bogota',region:'latam'},
  {flag:'🇨🇷',country:'Costa Rica',city:'San José',tz:'America/Costa_Rica',region:'latam'},
  {flag:'🇨🇺',country:'Cuba',city:'La Habana',tz:'America/Havana',region:'latam'},
  {flag:'🇩🇴',country:'República Dominicana',city:'Santo Domingo',tz:'America/Santo_Domingo',region:'latam'},
  {flag:'🇪🇨',country:'Ecuador',city:'Quito',tz:'America/Guayaquil',region:'latam'},
  {flag:'🇸🇻',country:'El Salvador',city:'San Salvador',tz:'America/El_Salvador',region:'latam'},
  {flag:'🇬🇹',country:'Guatemala',city:'Ciudad de Guatemala',tz:'America/Guatemala',region:'latam'},
  {flag:'🇭🇹',country:'Haití',city:'Puerto Príncipe',tz:'America/Port-au-Prince',region:'latam'},
  {flag:'🇭🇳',country:'Honduras',city:'Tegucigalpa',tz:'America/Tegucigalpa',region:'latam'},
  {flag:'🇲🇽',country:'México',city:'Ciudad de México',tz:'America/Mexico_City',region:'latam'},
  {flag:'🇳🇮',country:'Nicaragua',city:'Managua',tz:'America/Managua',region:'latam'},
  {flag:'🇵🇦',country:'Panamá',city:'Ciudad de Panamá',tz:'America/Panama',region:'latam'},
  {flag:'🇵🇾',country:'Paraguay',city:'Asunción',tz:'America/Asuncion',region:'latam'},
  {flag:'🇵🇪',country:'Perú',city:'Lima',tz:'America/Lima',region:'latam'},
  {flag:'🇺🇾',country:'Uruguay',city:'Montevideo',tz:'America/Montevideo',region:'latam'},
  {flag:'🇻🇪',country:'Venezuela',city:'Caracas · hora oficial',tz:'America/Caracas',region:'latam'},
  {flag:'🇪🇸',country:'España',city:'Madrid · península',tz:'Europe/Madrid',region:'europe'},
  {flag:'🇺🇸',country:'Estados Unidos',city:'Nevada · Las Vegas',tz:'America/Los_Angeles',region:'usa'}
];

let selectedDate = '2026-12-11T21:00:00-04:00';
let selectedRegion = 'all';

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function formatTime(date, tz) {
  return new Intl.DateTimeFormat('es-ES', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(date);
}

function dayLabel(date, tz) {
  return new Intl.DateTimeFormat('es-ES', {
    timeZone: tz,
    weekday: 'short'
  }).format(date).replace('.', '').toUpperCase();
}

function renderZones() {
  const instant = new Date(selectedDate);
  const search = $('#zoneSearch').value.trim().toLocaleLowerCase('es');

  const filtered = zones.filter(z =>
    (selectedRegion === 'all' || z.region === selectedRegion) &&
    (`${z.country} ${z.city}`).toLocaleLowerCase('es').includes(search)
  );

  $('#timezoneList').innerHTML = filtered.map(z => {
    const time = formatTime(instant, z.tz);
    const day = dayLabel(instant, z.tz);

    return `
      <div class="zone-item">
        <span class="zone-flag">${z.flag}</span>
        <div class="zone-info">
          <b>${z.country}</b>
          <small>${z.city}</small>
        </div>
        <div>
          <div class="zone-time">${time}</div>
          <div class="zone-day">
            ${day}${day !== dayLabel(instant, 'America/Caracas') ? ' · +/− 1 DÍA' : ''}
          </div>
        </div>
      </div>
    `;
  }).join('') || '<div class="zone-item">No se encontraron ubicaciones.</div>';
}

function updateDate(date) {
  selectedDate = date;

  const d = new Date(date);
  const opts = {
    timeZone: 'America/Caracas',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  };

  const label = new Intl.DateTimeFormat('es-ES', opts)
    .format(d)
    .toUpperCase();

  $('#selectedDateLabel').textContent =
    `${dayLabel(d, 'America/Caracas')} ${label}`;

  renderZones();
}

// Selector de fechas
$$('.date-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.date-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    updateDate(btn.dataset.date);
  });
});

// Filtros de regiones
$$('.region-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.region-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedRegion = btn.dataset.region;
    renderZones();
  });
});

// Buscador de países
$('#zoneSearch').addEventListener('input', renderZones);

// Fecha inicial
updateDate(selectedDate);

// MODALES: VER DETALLES DE CADA PARTIDO
$$('[data-open]').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = matches[Number(btn.dataset.open)];

    if (!m) return;

    $('#modalContent').innerHTML = `
      <span class="modal-kicker">
        ${m.date} · CLIMA: ${m.weather}
      </span>

      <h2>
        ${m.home.toUpperCase()}
        <br>
        <em style="color:var(--lime)">VS</em>
        ${m.away.toUpperCase()}
      </h2>

      <p>${m.intro}</p>

      <div class="special">
        <small>VENTAJA</small>
        ${m.advantage}
      </div>

      <div class="special">
        <small>DESVENTAJA</small>
        ${m.disadvantage}
      </div>

      <div class="special">
        <small>SITUACIÓN ESPECIAL</small>
        ${m.special}
      </div>
    `;

    $('#matchModal').classList.add('open');
    $('#matchModal').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

// Cerrar modal
function closeModal() {
  $('#matchModal').classList.remove('open');
  $('#matchModal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

$$('[data-close]').forEach(el => {
  el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// Animaciones al aparecer en pantalla
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, {threshold: 0.12});

$$('.reveal').forEach(el => observer.observe(el));

// Barra de progreso
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;

  $('#scrollProgress').style.width =
    (max > 0 ? scrollY / max * 100 : 0) + '%';
}, {passive: true});

// Efecto de cursor
window.addEventListener('pointermove', e => {
  const g = $('#cursorGlow');
  g.style.left = e.clientX + 'px';
  g.style.top = e.clientY + 'px';
}, {passive: true});

// Menú para móviles
$('#menuToggle').addEventListener('click', () => {
  $('.topbar nav').classList.toggle('open');
});

$$('.topbar nav a').forEach(a => {
  a.addEventListener('click', () => {
    $('.topbar nav').classList.remove('open');
  });
});
