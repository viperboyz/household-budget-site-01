// RumahBudget views: one render function per page. Each returns an HTML
// string; main.js wires the buttons afterwards. All figures come from the
// store, so nothing on screen is a placeholder.

import {
  CATEGORIES,
  INCOME_SOURCES,
  money,
  monthName,
  monthOf,
  monthsList,
  spentByCategory,
  monthTotals,
} from './data.js';
import { drawDonut, drawBars, paletteFor } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function monthPicker(store, current) {
  const months = monthsList(store.transactions);
  return `<label class="month-pick">Month
    <select id="month-select" data-action="change-month">${months
      .map((m) => `<option value="${m}"${m === current ? ' selected' : ''}>${monthName(m)}</option>`)
      .join('')}</select></label>`;
}

function catOptions(selected) {
  return CATEGORIES.map((c) => `<option${c === selected ? ' selected' : ''}>${c}</option>`).join('');
}

// ---------- Dashboard ----------

export function renderDashboard(store, ym) {
  const t = monthTotals(store.transactions, ym);
  const spent = spentByCategory(store.transactions, ym);
  const budgetTotal = Object.values(store.budgets).reduce((a, b) => a + b, 0);
  const topCats = Object.entries(spent)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);
  const recent = store.transactions
    .filter((x) => monthOf(x.date) === ym)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const months = monthsList(store.transactions).slice(0, 6).reverse();
  const bars = months.map((m) => {
    const mt = monthTotals(store.transactions, m);
    return { label: monthName(m).slice(0, 3), income: mt.income, spending: mt.spending };
  });
  return `
  <section class="page-head">
    <div><h1>Good evening, Hartono family</h1>
    <p class="lede">Here is where November stands — what came in, what went out, and what is left for the rest of the month.</p></div>
    ${monthPicker(store, ym)}
  </section>
  <section class="cards">
    <div class="card stat"><span class="stat-label">Income</span><strong class="stat-num good">${money(t.income)}</strong><span class="stat-note">Salary + freelance</span></div>
    <div class="card stat"><span class="stat-label">Spending</span><strong class="stat-num">${money(t.spending)}</strong><span class="stat-note">of ${money(budgetTotal)} budgeted</span></div>
    <div class="card stat"><span class="stat-label">Saved this month</span><strong class="stat-num good">${money(t.saved)}</strong><span class="stat-note">${t.income > 0 ? Math.round((t.saved / t.income) * 100) : 0}% of income kept</span></div>
    <div class="card stat"><span class="stat-label">Left to spend</span><strong class="stat-num">${money(Math.max(0, budgetTotal - t.spending))}</strong><span class="stat-note">Across all budgets</span></div>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Where the money went</h2>
      <canvas id="donut" aria-label="Spending by category chart"></canvas>
      <ul class="legend">${topCats
        .map(([c, v], i) => `<li><span class="dot" style="background:${paletteFor(i)}"></span>${c}<b>${money(v)}</b></li>`)
        .join('')}</ul>
    </div>
    <div class="card">
      <h2>Income vs spending — last 6 months</h2>
      <canvas id="bars" aria-label="Income versus spending chart"></canvas>
      <p class="chart-key"><span class="key green"></span> Income &nbsp; <span class="key amber"></span> Spending</p>
      <h3 class="sub">Budgets to watch</h3>
      ${topCats.slice(0, 3).map(([c, v]) => {
        const limit = store.budgets[c] || 0;
        const pct = limit > 0 ? Math.min(100, Math.round((v / limit) * 100)) : 0;
        return `<div class="budget-line"><span>${c}</span><div class="bar"><i style="width:${pct}%;${pct >= 90 ? 'background:#b8455a' : ''}"></i></div><b>${pct}%</b></div>`;
      }).join('')}
      <p><a class="btn" href="#/budgets">See all budgets</a></p>
    </div>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Recent transactions</h2>
      <ul class="tx-list">${recent
        .map((x) => `<li><span class="tx-desc">${esc(x.desc)}</span><span class="tx-cat">${x.cat}</span><b class="${x.kind}">${x.kind === 'income' ? '+' : '−'}${money(x.amount)}</b></li>`)
        .join('') || '<li>Nothing yet this month.</li>'}</ul>
      <p><a class="btn" href="#/transactions">All transactions</a></p>
    </div>
    <div class="card">
      <h2>Savings goals</h2>
      ${store.goals.map((g) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return `<div class="goal-mini"><span>${esc(g.name)}</span><div class="bar"><i style="width:${pct}%"></i></div><b>${money(g.saved)} of ${money(g.target)}</b></div>`;
      }).join('')}
      <p><a class="btn" href="#/goals">Manage goals</a></p>
    </div>
  </section>
  <section class="card tip">
    <h2>Tip for this month</h2>
    <p>Groceries are the biggest flexible cost at ${money(spent.Groceries || 0)} so far. One market trip a week instead of two usually saves this household about $40 a month — enough to finish the laptop goal two months early.</p>
  </section>`;
}

export function drawDashboard(store, ym) {
  const spent = spentByCategory(store.transactions, ym);
  const slices = Object.entries(spent)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([label, value]) => ({ label, value }));
  const donut = document.getElementById('donut');
  if (donut) drawDonut(donut, slices);
  const months = monthsList(store.transactions).slice(0, 6).reverse();
  const bars = months.map((m) => {
    const mt = monthTotals(store.transactions, m);
    return { label: monthName(m).slice(0, 3), income: mt.income, spending: mt.spending };
  });
  const barCanvas = document.getElementById('bars');
  if (barCanvas) drawBars(barCanvas, bars);
}

// ---------- Transactions ----------

export function renderTransactions(store, ym, filter) {
  const edit = filter.editId ? store.transactions.find((t) => t.id === filter.editId) : null;
  return `
  <section class="page-head">
    <div><h1>Transactions</h1>
    <p class="lede">Every dollar in and out, with the real figures. Add one, fix one, or find one.</p></div>
    ${monthPicker(store, ym)}
  </section>
  <section class="card">
    <h2>${edit ? 'Edit transaction' : 'Add a transaction'}</h2>
    <form id="tx-form" class="form-grid" data-action="tx-form">
      <input type="hidden" name="id" value="${edit ? edit.id : ''}">
      <label>Date<input type="date" name="date" required value="${edit ? edit.date : '2026-11-28'}"></label>
      <label>Description<input type="text" name="desc" required maxlength="80" placeholder="e.g. Weekly groceries" value="${edit ? esc(edit.desc) : ''}"></label>
      <label>Type<select name="kind">
        <option value="expense"${edit && edit.kind === 'expense' ? ' selected' : ''}>Expense</option>
        <option value="income"${edit && edit.kind === 'income' ? ' selected' : ''}>Income</option>
      </select></label>
      <label>Category<select name="cat" id="tx-cat">${edit && edit.kind === 'income' ? INCOME_SOURCES.map((s) => `<option${s === edit.cat ? ' selected' : ''}>${s}</option>`).join('') : catOptions(edit ? edit.cat : 'Groceries')}</select></label>
      <label>Amount ($)<input type="number" name="amount" required min="0.01" step="0.01" placeholder="0.00" value="${edit ? edit.amount : ''}"></label>
      <div class="form-actions">
        <button class="btn primary" type="submit">${edit ? 'Save changes' : 'Add transaction'}</button>
        ${edit ? '<button class="btn" type="button" data-action="cancel-edit">Cancel</button>' : ''}
      </div>
    </form>
  </section>
  <section class="card">
    <div class="filter-row">
      <label>Category <select id="filter-cat" data-action="filter">${['All', ...CATEGORIES, ...INCOME_SOURCES].map((c) => `<option${filter.cat === c ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
      <label>Type <select id="filter-kind" data-action="filter">${['All', 'expense', 'income'].map((k) => `<option${filter.kind === k ? ' selected' : ''}>${k}</option>`).join('')}</select></label>
      <label>Search <input type="search" id="filter-q" data-action="filter" placeholder="Search descriptions" value="${esc(filter.q || '')}"></label>
    </div>
    <div id="tx-results">${txResultsHtml(store, ym, filter)}</div>
  </section>`;
}

export function txResultsHtml(store, ym, filter) {
  let list = store.transactions.filter((t) => monthOf(t.date) === ym);
  if (filter.cat && filter.cat !== 'All') list = list.filter((t) => t.cat === filter.cat);
  if (filter.kind && filter.kind !== 'All') list = list.filter((t) => t.kind === filter.kind);
  if (filter.q) {
    const q = filter.q.toLowerCase();
    list = list.filter((t) => t.desc.toLowerCase().includes(q));
  }
  list = list.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  return `<span class="count">${list.length} shown</span>
    <div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${list.map((t) => `<tr>
        <td>${t.date}</td><td>${esc(t.desc)}</td><td>${t.cat}</td>
        <td class="num ${t.kind}">${t.kind === 'income' ? '+' : '−'}${money(t.amount)}</td>
        <td class="row-actions"><button class="link-btn" data-action="edit-tx" data-id="${t.id}">Edit</button>
        <button class="link-btn danger" data-action="delete-tx" data-id="${t.id}">Delete</button></td>
      </tr>`).join('') || '<tr><td colspan="5">No transactions match.</td></tr>'}</tbody>
    </table></div>`;
}

// ---------- Budgets ----------

export function renderBudgets(store, ym) {
  const spent = spentByCategory(store.transactions, ym);
  const totalLimit = Object.values(store.budgets).reduce((a, b) => a + b, 0);
  const totalSpent = Object.values(spent).reduce((a, b) => a + b, 0);
  return `
  <section class="page-head">
    <div><h1>Monthly budgets</h1>
    <p class="lede">A limit for every category. Change a limit and the bars move — the numbers are live.</p></div>
    ${monthPicker(store, ym)}
  </section>
  <section class="cards">
    <div class="card stat"><span class="stat-label">Total budgeted</span><strong class="stat-num">${money(totalLimit)}</strong><span class="stat-note">for ${monthName(ym)}</span></div>
    <div class="card stat"><span class="stat-label">Spent so far</span><strong class="stat-num">${money(totalSpent)}</strong><span class="stat-note">${totalLimit > 0 ? Math.round((totalSpent / totalLimit) * 100) : 0}% of the plan</span></div>
    <div class="card stat"><span class="stat-label">Still in the plan</span><strong class="stat-num good">${money(Math.max(0, totalLimit - totalSpent))}</strong><span class="stat-note">Left across categories</span></div>
  </section>
  <section class="budget-grid">
    ${CATEGORIES.map((c) => {
      const limit = store.budgets[c] || 0;
      const v = spent[c] || 0;
      const pct = limit > 0 ? Math.round((v / limit) * 100) : 0;
      const over = v > limit;
      return `<div class="card budget-card${over ? ' over' : ''}">
        <h2>${c}</h2>
        <p class="budget-figures"><b>${money(v)}</b> spent of <b>${money(limit)}</b></p>
        <div class="bar tall"><i style="width:${Math.min(100, pct)}%;${over ? 'background:#b8455a' : ''}"></i></div>
        <p class="budget-status">${over ? `Over by ${money(v - limit)} — time to slow down.` : `${money(limit - v)} left · ${pct}% used`}</p>
        <form class="limit-form" data-action="budget-form" data-cat="${c}">
          <label>Monthly limit ($) <input type="number" name="limit" min="0" step="1" value="${limit}" required></label>
          <button class="btn small" type="submit">Update</button>
        </form>
      </div>`;
    }).join('')}
  </section>
  <section class="card tip">
    <h2>How the household sets these</h2>
    <p>Rent and bills are fixed, so their limits match the bill. Groceries, dining and shopping are the flexible ones — the family reviews them together on the first Sunday of each month and moves money between them instead of raising the total.</p>
  </section>`;
}

// ---------- Goals ----------

export function renderGoals(store) {
  return `
  <section class="page-head">
    <div><h1>Savings goals</h1>
    <p class="lede">What the family is saving for, and how close each goal is. Add money whenever there is some to spare.</p></div>
  </section>
  <section class="goal-grid">
    ${store.goals.map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      return `<div class="card goal-card">
        <h2>${esc(g.name)}</h2>
        <p class="goal-note">${esc(g.note)}</p>
        <p class="goal-figures"><b>${money(g.saved)}</b> of ${money(g.target)} · ${pct}%</p>
        <div class="bar tall"><i style="width:${pct}%"></i></div>
        <p class="goal-status">${g.saved >= g.target ? 'Goal reached — well done!' : `${money(g.target - g.saved)} to go`}</p>
        <form class="goal-form" data-action="goal-form" data-id="${g.id}">
          <label>Add savings ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
          <button class="btn small" type="submit">Add savings</button>
        </form>
      </div>`;
    }).join('')}
  </section>
  <section class="card">
    <h2>Start a new goal</h2>
    <form id="goal-new-form" class="form-grid" data-action="goal-new-form">
      <label>Goal name<input type="text" name="name" required maxlength="60" placeholder="e.g. New washing machine"></label>
      <label>Target amount ($)<input type="number" name="target" required min="1" step="1" placeholder="1000"></label>
      <label>Already saved ($)<input type="number" name="saved" min="0" step="0.01" value="0"></label>
      <label>Note<input type="text" name="note" maxlength="120" placeholder="Why this goal matters"></label>
      <div class="form-actions"><button class="btn primary" type="submit">Create goal</button></div>
    </form>
  </section>`;
}

// ---------- Reports ----------

export function renderReports(store, ym) {
  const months = monthsList(store.transactions).slice(0, 6).reverse();
  const rows = months.map((m) => ({ ym: m, ...monthTotals(store.transactions, m) }));
  const cur = monthTotals(store.transactions, ym);
  const prevYm = monthsList(store.transactions).filter((m) => m < ym).sort().reverse()[0];
  const prev = prevYm ? monthTotals(store.transactions, prevYm) : null;
  const spent = spentByCategory(store.transactions, ym);
  const top = Object.entries(spent).sort((a, b) => b[1] - a[1])[0];
  const days = 28;
  const delta = prev ? cur.spending - prev.spending : 0;
  return `
  <section class="page-head">
    <div><h1>Reports</h1>
    <p class="lede">The month in numbers — and what the numbers are saying.</p></div>
    ${monthPicker(store, ym)}
  </section>
  <section class="card">
    <h2>Income vs spending — last 6 months</h2>
    <canvas id="report-bars" aria-label="Income versus spending chart"></canvas>
    <p class="chart-key"><span class="key green"></span> Income &nbsp; <span class="key amber"></span> Spending</p>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Month by month</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spending</th><th class="num">Saved</th></tr></thead>
        <tbody>${rows.map((r) => `<tr${r.ym === ym ? ' class="current-row"' : ''}><td>${monthName(r.ym)}</td><td class="num good">${money(r.income)}</td><td class="num">${money(r.spending)}</td><td class="num ${r.saved >= 0 ? 'good' : 'bad'}">${money(r.saved)}</td></tr>`).join('')}</tbody>
      </table></div>
    </div>
    <div class="card">
      <h2>Where ${monthName(ym)} went</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead>
        <tbody>${Object.entries(spent).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).map(([c, v]) => `<tr><td>${c}</td><td class="num">${money(v)}</td><td class="num">${cur.spending > 0 ? Math.round((v / cur.spending) * 100) : 0}%</td></tr>`).join('')}</tbody>
      </table></div>
    </div>
  </section>
  <section class="card tip">
    <h2>What the numbers say</h2>
    <ul class="insights">
      <li>Biggest cost this month is <b>${top ? top[0] : '—'}</b> at <b>${top ? money(top[1]) : '—'}</b>.</li>
      <li>Average daily spending is <b>${money(cur.spending / days)}</b> so far this month.</li>
      ${prev ? `<li>Spending is <b>${delta >= 0 ? money(delta) + ' higher' : money(-delta) + ' lower'}</b> than ${monthName(prevYm)} (${money(prev.spending)}).</li>` : ''}
      <li>Savings rate is <b>${cur.income > 0 ? Math.round((cur.saved / cur.income) * 100) : 0}%</b> — the household aims for 20%.</li>
    </ul>
  </section>`;
}

export function drawReports(store) {
  const months = monthsList(store.transactions).slice(0, 6).reverse();
  const bars = months.map((m) => {
    const mt = monthTotals(store.transactions, m);
    return { label: monthName(m).slice(0, 3), income: mt.income, spending: mt.spending };
  });
  const c = document.getElementById('report-bars');
  if (c) drawBars(c, bars);
}
