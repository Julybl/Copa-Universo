
const matches = [
  {
    date: 'MIÉRCOLES · 06 ENERO 2027',
    home: 'Juventus',
    away: 'Bayern München',
    weather: 'VENDAVAL',
    intro: 'Las fuertes corrientes de aire alteran la trayectoria del balón y dificultan los desplazamientos, aunque pueden favorecer la potencia de determinadas acciones.',
    advantage: '+18% en Tiro y Retención para los jugadores del campo, aprovechando las corrientes de aire.',
    disadvantage: '−18% en C.V. y Velocidad. Además, la dificultad de avance entre casillas aumenta en +40.',
    special: 'Disminuye la potencia de los disparos realizados desde cualquier parte del campo, excepto dentro del área, en un −35%.'
  },
  {
    date: 'JUEVES · 07 ENERO 2027',
    home: 'SSC Napoli',
    away: 'Manchester City',
    weather: 'VENDAVAL',
    intro: 'Las fuertes corrientes de aire alteran la trayectoria del balón y dificultan los desplazamientos, aunque pueden favorecer la potencia de determinadas acciones.',
    advantage: '+18% en Tiro y Retención para los jugadores del campo, aprovechando las corrientes de aire.',
    disadvantage: '−18% en C.V. y Velocidad. Además, la dificultad de avance entre casillas aumenta en +40.',
    special: 'Disminuye la potencia de los disparos realizados desde cualquier parte del campo, excepto dentro del área, en un −35%.'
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

let selectedDate = '2027-01-06T21:00:00-04:00';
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

// Inicializar fecha
updateDate(selectedDate);

// MODALES: VER DETALLES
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

// Animaciones al aparecer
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

// Menú móvil
$('#menuToggle').addEventListener('click', () => {
  $('.topbar nav').classList.toggle('open');
});

$$('.topbar nav a').forEach(a => {
  a.addEventListener('click', () => {
    $('.topbar nav').classList.remove('open');
  });
});
