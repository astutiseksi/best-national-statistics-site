// Nusantara in Numbers — router and page wiring.
// Hash routes keep the whole site in one static page that works from any
// static file server with no network requests:
//
//   #/             overview      #/economy     economy detail
//   #/people       people        #/provinces   searchable province table
//   #/indicators   indicator table with sources
//   #/about        sources and method notes
//
// window.__shotReady flips to true once a page has rendered, so screenshot
// tooling knows when the page is complete.

import { indicators, provinces } from './data.js';
import {
  overviewPage, economyPage, peoplePage, provincesPage,
  indicatorsPage, aboutPage, missingPage, provinceRow,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

const routes = {
  '/': { title: 'Indonesia in Numbers — National Statistics', page: overviewPage },
  '/economy': { title: 'Economy — Indonesia in Numbers', page: economyPage },
  '/people': { title: 'People — Indonesia in Numbers', page: peoplePage },
  '/provinces': { title: 'Provinces — Indonesia in Numbers', page: provincesPage },
  '/indicators': { title: 'All Indicators — Indonesia in Numbers', page: indicatorsPage },
  '/about': { title: 'About & Sources — Indonesia in Numbers', page: aboutPage },
};

function currentPath() {
  const hash = location.hash.replace(/^#/, '');
  return routes[hash] ? hash : (hash === '' ? '/' : null);
}

function wireOverview() {
  const form = document.getElementById('hero-search');
  const box = document.getElementById('hero-results');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = document.getElementById('hero-q').value.trim().toLowerCase();
    if (!q) { box.innerHTML = ''; return; }
    const indHits = indicators.filter((i) =>
      `${i.label} ${i.value} ${i.source}`.toLowerCase().includes(q));
    const provHits = provinces.filter((p) =>
      `${p.name} ${p.capital}`.toLowerCase().includes(q));
    const parts = [];
    indHits.forEach((i) => parts.push(
      `<a class="hit" href="#/indicators"><strong>${i.label}</strong> — ${i.value} <span>(${i.period})</span></a>`));
    provHits.forEach((p) => parts.push(
      `<a class="hit" href="#/provinces"><strong>${p.name}</strong> — population ${p.population.toFixed(2)} m, HDI ${p.hdi.toFixed(2)}</a>`));
    box.innerHTML = parts.length
      ? parts.join('')
      : `<p class="hit-none">No indicator or province matches “${q}”. Try “inflation” or “Java”.</p>`;
  });
}

function wireProvinces() {
  const tbody = document.querySelector('#prov-table tbody');
  if (!tbody) return;
  const q = document.getElementById('prov-q');
  const island = document.getElementById('prov-island');
  const count = document.getElementById('prov-count');
  let sortKey = null;
  let sortDir = 1;

  function draw() {
    const needle = q.value.trim().toLowerCase();
    let rows = provinces.filter((p) => {
      const matchesText = !needle || `${p.name} ${p.capital}`.toLowerCase().includes(needle);
      const matchesIsland = !island.value || p.island === island.value;
      return matchesText && matchesIsland;
    });
    if (sortKey) {
      rows = [...rows].sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        return (typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv))) * sortDir;
      });
    }
    tbody.innerHTML = rows.map(provinceRow).join('');
    const pop = rows.reduce((sum, p) => sum + p.population, 0);
    count.textContent = `${rows.length} of ${provinces.length} provinces · ${pop.toFixed(1)} million people`;
  }
  q.addEventListener('input', draw);
  island.addEventListener('change', draw);
  document.querySelectorAll('#prov-table [data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (sortKey === key) sortDir *= -1; else { sortKey = key; sortDir = 1; }
      draw();
    });
  });
  draw();
}

function wireIndicators() {
  const input = document.getElementById('ind-q');
  if (!input) return;
  const rows = [...document.querySelectorAll('#ind-table tbody tr')];
  const count = document.getElementById('ind-count');
  function apply() {
    const needle = input.value.trim().toLowerCase();
    let shown = 0;
    rows.forEach((row) => {
      const visible = !needle || row.textContent.toLowerCase().includes(needle);
      row.style.display = visible ? '' : 'none';
      if (visible) shown++;
    });
    count.textContent = `${shown} of ${rows.length} indicators`;
  }
  input.addEventListener('input', apply);
  apply();
}

function render() {
  window.__shotReady = false;
  const path = currentPath();
  const route = path ? routes[path] : null;
  document.title = route ? route.title : 'Not found — Indonesia in Numbers';
  app.innerHTML = route ? route.page() : missingPage();
  navLinks.forEach((a) => {
    const target = a.getAttribute('href').replace(/^#/, '');
    a.classList.toggle('active', target === path);
  });
  if (path === '/') wireOverview();
  if (path === '/provinces') wireProvinces();
  if (path === '/indicators') wireIndicators();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
