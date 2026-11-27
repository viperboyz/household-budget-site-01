// RumahBudget router and wiring: hash routes, one state object, and every
// control on the page doing what it says. No network anywhere — the store
// lives in localStorage (see data.js).

import {
  CATEGORIES,
  INCOME_SOURCES,
  loadStore,
  saveStore,
  resetStore,
  newId,
} from './data.js';
import {
  monthPicker,
  renderDashboard,
  drawDashboard,
  renderTransactions,
  txResultsHtml,
  renderBudgets,
  renderGoals,
  renderReports,
  drawReports,
} from './views.js';

const store = loadStore();
let currentMonth = '2026-11';
let notice = '';
const txFilter = { cat: 'All', kind: 'All', q: '', editId: null };

const view = document.getElementById('view');

function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transactions')) return 'transactions';
  if (hash.startsWith('#/budgets')) return 'budgets';
  if (hash.startsWith('#/goals')) return 'goals';
  if (hash.startsWith('#/reports')) return 'reports';
  return 'dashboard';
}

function render() {
  const r = route();
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#/' + (r === 'dashboard' ? '' : r));
  });
  let html = '';
  if (r === 'transactions') html = renderTransactions(store, currentMonth, txFilter);
  else if (r === 'budgets') html = renderBudgets(store, currentMonth);
  else if (r === 'goals') html = renderGoals(store);
  else if (r === 'reports') html = renderReports(store, currentMonth);
  else html = renderDashboard(store, currentMonth);
  view.innerHTML = (notice ? `<p class="notice" role="status">${notice}</p>` : '') + html;
  notice = '';
  if (r === 'dashboard') drawDashboard(store, currentMonth);
  if (r === 'reports') drawReports(store);
  window.scrollTo(0, 0);
}

function saveAndRender(msg) {
  saveStore(store);
  notice = msg;
  render();
}

// ---- transaction form ----

function onTxForm(form) {
  const data = new FormData(form);
  const id = String(data.get('id') || '');
  const tx = {
    id: id || newId('t'),
    date: String(data.get('date')),
    desc: String(data.get('desc')).trim(),
    kind: String(data.get('kind')),
    cat: String(data.get('cat')),
    amount: Math.round(Number(data.get('amount')) * 100) / 100,
  };
  if (!tx.desc || !(tx.amount > 0) || !tx.date) return;
  if (id) {
    const i = store.transactions.findIndex((t) => t.id === id);
    if (i >= 0) store.transactions[i] = tx;
    txFilter.editId = null;
    saveAndRender(`Updated “${tx.desc}” — $${tx.amount.toFixed(2)}.`);
  } else {
    store.transactions.push(tx);
    saveAndRender(`Added “${tx.desc}” — $${tx.amount.toFixed(2)}.`);
  }
}

function onBudgetForm(form) {
  const cat = form.getAttribute('data-cat');
  const limit = Math.max(0, Math.round(Number(new FormData(form).get('limit')) || 0));
  store.budgets[cat] = limit;
  saveAndRender(`${cat} budget set to $${limit.toLocaleString('en-US')} a month.`);
}

function onGoalForm(form) {
  const id = form.getAttribute('data-id');
  const amount = Math.round(Number(new FormData(form).get('amount')) * 100) / 100;
  const goal = store.goals.find((g) => g.id === id);
  if (!goal || !(amount > 0)) return;
  goal.saved = Math.round((goal.saved + amount) * 100) / 100;
  saveAndRender(`Added $${amount.toFixed(2)} to “${goal.name}”.`);
}

function onGoalNewForm(form) {
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const target = Math.round(Number(data.get('target')) || 0);
  const saved = Math.round(Number(data.get('saved')) * 100) / 100 || 0;
  if (!name || !(target > 0)) return;
  store.goals.push({
    id: newId('g'),
    name,
    target,
    saved: Math.min(saved, target),
    note: String(data.get('note') || '').trim() || 'A new goal for the family.',
  });
  saveAndRender(`Goal “${name}” created.`);
}

// ---- global wiring (event delegation) ----

document.addEventListener('submit', (e) => {
  const form = e.target;
  if (!(form instanceof HTMLFormElement)) return;
  const action = form.getAttribute('data-action');
  if (!action) return;
  e.preventDefault();
  if (action === 'tx-form') onTxForm(form);
  else if (action === 'budget-form') onBudgetForm(form);
  else if (action === 'goal-form') onGoalForm(form);
  else if (action === 'goal-new-form') onGoalNewForm(form);
});

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.getAttribute('data-action');
  if (action === 'edit-tx') {
    txFilter.editId = el.getAttribute('data-id');
    render();
    document.getElementById('tx-form')?.scrollIntoView({ block: 'start' });
  } else if (action === 'cancel-edit') {
    txFilter.editId = null;
    render();
  } else if (action === 'delete-tx') {
    const id = el.getAttribute('data-id');
    const tx = store.transactions.find((t) => t.id === id);
    if (tx && window.confirm(`Delete “${tx.desc}” ($${tx.amount.toFixed(2)})?`)) {
      store.transactions = store.transactions.filter((t) => t.id !== id);
      saveAndRender(`Deleted “${tx.desc}”.`);
    }
  } else if (action === 'reset-data') {
    if (window.confirm('Reset all figures back to the original demo data? Your changes will be lost.')) {
      const fresh = resetStore();
      store.transactions = fresh.transactions;
      store.budgets = fresh.budgets;
      store.goals = fresh.goals;
      saveAndRender('Demo data restored.');
    }
  }
});

document.addEventListener('change', (e) => {
  const el = e.target;
  if (!(el instanceof HTMLElement)) return;
  const action = el.getAttribute('data-action');
  if (action === 'change-month') {
    currentMonth = el.value;
    render();
    return;
  }
  if (action === 'filter') {
    if (el.id === 'filter-cat') txFilter.cat = el.value;
    if (el.id === 'filter-kind') txFilter.kind = el.value;
    if (el.id === 'filter-q') txFilter.q = el.value;
    refreshTxResults();
    return;
  }
  // Swap the category list when the transaction type changes.
  if (el.name === 'kind' && el.closest('#tx-form')) {
    const cat = document.getElementById('tx-cat');
    if (!cat) return;
    const list = el.value === 'income' ? INCOME_SOURCES : CATEGORIES;
    cat.innerHTML = list.map((c) => `<option>${c}</option>`).join('');
  }
});

document.addEventListener('input', (e) => {
  const el = e.target;
  if (el instanceof HTMLElement && el.id === 'filter-q') {
    txFilter.q = el.value;
    refreshTxResults();
  }
});

function refreshTxResults() {
  const wrap = document.getElementById('tx-results');
  if (wrap) wrap.innerHTML = txResultsHtml(store, currentMonth, txFilter);
}

window.addEventListener('hashchange', () => {
  txFilter.editId = null;
  render();
});

render();
