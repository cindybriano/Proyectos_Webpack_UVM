import './styles/main.scss';
import logo from './assets/logo.png';
import catalogos from './data/catalogos.json';
import csvInicial from './data/tickets.csv';
import Papa from 'papaparse';
import countBy from 'lodash/countBy';
import orderBy from 'lodash/orderBy';
import Chart from 'chart.js/auto';

const $ = (id) => document.getElementById(id);
const storageKey = 'soporte-ti-tickets-v1';
const form = $('ticket-form');
const dialog = $('ticket-dialog');
let editingId = null;
let deferredPrompt = null;
let toastTimer;
let tickets = loadTickets();

$('brand-logo').src = logo;

// El CSV inicial se importa con Webpack. Los cambios se guardan en el navegador.
function loadTickets() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.warn('No se pudieron recuperar los tickets locales.', error);
  }
  return Papa.parse(csvInicial, { header: true, skipEmptyLines: true }).data;
}

function saveTickets(next) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
    tickets = next;
    render();
    return true;
  } catch (error) {
    notify('No se pudo guardar. Verifica que el almacenamiento local esté permitido.');
    return false;
  }
}

function notify(message) {
  $('toast').textContent = message;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3200);
}

function addOptions(select, values) {
  values.forEach(value => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}
addOptions(form.elements.categoria, catalogos.categorias);
addOptions(form.elements.prioridad, catalogos.prioridades);
addOptions(form.elements.estado, catalogos.estados);
addOptions($('category-filter'), catalogos.categorias);
addOptions($('status-filter'), catalogos.estados);

Chart.defaults.font.family = '"Segoe UI", system-ui, sans-serif';
Chart.defaults.color = '#63738a';
const chartColors = ['#d7912e', '#5288bf', '#28a48a'];

const categoryChart = new Chart($('category-chart'), {
  type: 'bar',
  data: { labels: catalogos.categorias, datasets: [{ label: 'Tickets', data: [], backgroundColor: '#397bb6', borderRadius: 6, maxBarThickness: 55 }] },
  options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: '#edf1f6' } }, x: { grid: { display: false } } } }
});
const statusChart = new Chart($('status-chart'), {
  type: 'doughnut',
  data: { labels: catalogos.estados, datasets: [{ data: [], backgroundColor: chartColors, borderColor: '#fff', borderWidth: 3 }] },
  options: { responsive: true, maintainAspectRatio: false, animation: false, cutout: '66%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 9, padding: 12, font: { size: 11 } } } } }
});

function textCell(content) {
  const cell = document.createElement('td');
  cell.textContent = content ?? '';
  return cell;
}
function tagCell(value) {
  const cell = document.createElement('td');
  const span = document.createElement('span');
  span.className = 'tag ' + String(value).toLowerCase().replaceAll(' ', '-');
  span.textContent = value;
  cell.append(span);
  return cell;
}
function action(text, className, handler) {
  const button = document.createElement('button');
  button.className = 'text-button ' + className;
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', handler);
  return button;
}
function renderRows() {
  const term = $('search').value.trim().toLocaleLowerCase('es');
  const estado = $('status-filter').value;
  const categoria = $('category-filter').value;
  const visible = orderBy(tickets.filter(ticket => {
    const searchable = [ticket.id, ticket.titulo, ticket.solicitante, ticket.descripcion].join(' ').toLocaleLowerCase('es');
    return searchable.includes(term) && (!estado || ticket.estado === estado) && (!categoria || ticket.categoria === categoria);
  }), ['fecha', 'id'], ['desc', 'desc']);

  const rows = $('ticket-rows');
  rows.replaceChildren();
  visible.forEach(ticket => {
    const row = document.createElement('tr');
    const titleCell = document.createElement('td');
    const id = document.createElement('span');
    id.className = 'ticket-id';
    id.textContent = ticket.id;
    const title = document.createElement('strong');
    title.className = 'ticket-title';
    title.textContent = ticket.titulo;
    titleCell.append(id, title);
    const actions = document.createElement('td');
    const group = document.createElement('div');
    group.className = 'actions';
    if (ticket.estado !== 'Resuelto') {
      group.append(action('Resolver', '', () => {
        if (saveTickets(tickets.map(t => t.id === ticket.id ? { ...t, estado: 'Resuelto' } : t))) notify('Ticket marcado como resuelto.');
      }));
    }
    group.append(action('Editar', '', () => showForm(ticket)), action('Eliminar', 'danger', () => {
      if (window.confirm('¿Eliminar el ticket ' + ticket.id + '?')) {
        if (saveTickets(tickets.filter(t => t.id !== ticket.id))) notify('Ticket eliminado.');
      }
    }));
    actions.append(group);
    row.append(titleCell, textCell(ticket.solicitante), textCell(ticket.categoria), tagCell(ticket.prioridad), tagCell(ticket.estado), actions);
    rows.append(row);
  });
  $('empty').hidden = visible.length > 0;
  $('count-text').textContent = visible.length + ' de ' + tickets.length + ' tickets';
}

// Lodash agrupa los registros y Chart.js actualiza las gráficas.
function render() {
  const states = countBy(tickets, 'estado');
  const categories = countBy(tickets, 'categoria');
  $('total').textContent = tickets.length;
  $('pending').textContent = states.Pendiente || 0;
  $('progress').textContent = states['En proceso'] || 0;
  $('resolved').textContent = states.Resuelto || 0;
  const categoryCounts = catalogos.categorias.map(c => categories[c] || 0);
  const statusCounts = catalogos.estados.map(s => states[s] || 0);
  categoryChart.data.datasets[0].data = categoryCounts;
  statusChart.data.datasets[0].data = statusCounts;
  $('category-chart').setAttribute('aria-label', catalogos.categorias.map((c, i) => c + ': ' + categoryCounts[i]).join(', '));
  $('status-chart').setAttribute('aria-label', catalogos.estados.map((s, i) => s + ': ' + statusCounts[i]).join(', '));
  categoryChart.update();
  statusChart.update();
  $('resolution').textContent = (tickets.length ? Math.round((states.Resuelto || 0) / tickets.length * 100) : 0) + '% de tickets resueltos';
  renderRows();
}

function showForm(ticket = null) {
  editingId = ticket?.id ?? null;
  form.reset();
  $('form-heading').textContent = ticket ? 'Editar ticket ' + ticket.id : 'Nuevo ticket';
  form.elements.prioridad.value = 'Media';
  if (ticket) {
    ['titulo', 'solicitante', 'categoria', 'prioridad', 'estado', 'descripcion'].forEach(field => {
      form.elements[field].value = ticket[field] || '';
    });
  }
  dialog.showModal();
  form.elements.titulo.focus();
}

function localDate() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
}

$('new-ticket').addEventListener('click', () => showForm());
$('cancel').addEventListener('click', () => dialog.close());
$('close-dialog').addEventListener('click', () => dialog.close());
form.addEventListener('submit', event => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(form));
  values.titulo = values.titulo.trim();
  values.solicitante = values.solicitante.trim();
  values.descripcion = values.descripcion.trim();
  if (!values.titulo || !values.solicitante) {
    notify('Escribe el título y el solicitante.');
    return;
  }
  const next = editingId
    ? tickets.map(ticket => ticket.id === editingId ? { ...ticket, ...values } : ticket)
    : [...tickets, { id: 'ST-' + crypto.randomUUID().slice(0, 8).toUpperCase(), fecha: localDate(), ...values }];
  if (saveTickets(next)) {
    dialog.close();
    notify(editingId ? 'Ticket actualizado.' : 'Ticket registrado.');
  }
});

$('search').addEventListener('input', renderRows);
$('status-filter').addEventListener('change', renderRows);
$('category-filter').addEventListener('change', renderRows);
$('export').addEventListener('click', () => {
  const fields = ['id', 'titulo', 'solicitante', 'categoria', 'prioridad', 'estado', 'fecha', 'descripcion'];
  const csv = Papa.unparse({ fields, data: tickets.map(t => fields.map(f => t[f] ?? '')) }, { escapeFormulae: true });
  const url = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'tickets-soporte.csv';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify('Archivo CSV exportado.');
});

// El navegador informa si existe conexión; Workbox conserva la aplicación.
function updateConnection() {
  $('connection').classList.toggle('offline', !navigator.onLine);
  $('connection-text').textContent = navigator.onLine ? 'En línea' : 'Sin conexión';
}
window.addEventListener('online', updateConnection);
window.addEventListener('offline', updateConnection);
updateConnection();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => { $('offline-status').textContent = 'Aplicación lista para trabajar sin conexión.'; })
    .catch(() => { $('offline-status').textContent = 'Modo sin conexión no disponible. Abre desde localhost o HTTPS.'; });
} else {
  $('offline-status').textContent = 'Este navegador no permite Service Workers.';
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredPrompt = event;
  $('install').hidden = false;
});
$('install').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  await deferredPrompt.prompt();
  deferredPrompt = null;
  $('install').hidden = true;
});
window.addEventListener('appinstalled', () => { $('install').hidden = true; });

render();
