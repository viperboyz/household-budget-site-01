// RumahBudget data layer: seed figures for the Hartono household, plus the
// little store that keeps them in the browser (localStorage, no network).
// Every figure below is the household's own demo data, written here by hand.

export const CATEGORIES = [
  'Groceries',
  'Housing',
  'Utilities',
  'Transport',
  'Dining Out',
  'Entertainment',
  'Health',
  'Education',
  'Shopping',
  'Other',
];

export const INCOME_SOURCES = ['Salary', 'Freelance', 'Refund', 'Other income'];

const SEED_TX = [
  // November 2026 — the current month
  { id: 't01', date: '2026-11-01', desc: 'Monthly salary — PT Nusantara', amount: 4200, kind: 'income', cat: 'Salary' },
  { id: 't02', date: '2026-11-01', desc: 'Rent — apartment', amount: 1450, kind: 'expense', cat: 'Housing' },
  { id: 't03', date: '2026-11-02', desc: 'Weekly groceries — market', amount: 96.4, kind: 'expense', cat: 'Groceries' },
  { id: 't04', date: '2026-11-02', desc: 'Electricity bill', amount: 84.2, kind: 'expense', cat: 'Utilities' },
  { id: 't05', date: '2026-11-03', desc: 'Bus + train passes', amount: 42.0, kind: 'expense', cat: 'Transport' },
  { id: 't06', date: '2026-11-04', desc: 'School books — Fadhlan', amount: 58.75, kind: 'expense', cat: 'Education' },
  { id: 't07', date: '2026-11-05', desc: 'Dinner out — family', amount: 46.9, kind: 'expense', cat: 'Dining Out' },
  { id: 't08', date: '2026-11-07', desc: 'Weekly groceries — supermarket', amount: 112.3, kind: 'expense', cat: 'Groceries' },
  { id: 't09', date: '2026-11-08', desc: 'Cinema tickets x4', amount: 38.0, kind: 'expense', cat: 'Entertainment' },
  { id: 't10', date: '2026-11-09', desc: 'Internet + phone', amount: 62.5, kind: 'expense', cat: 'Utilities' },
  { id: 't11', date: '2026-11-10', desc: 'Pharmacy — vitamins', amount: 24.6, kind: 'expense', cat: 'Health' },
  { id: 't12', date: '2026-11-12', desc: 'Weekly groceries — market', amount: 88.15, kind: 'expense', cat: 'Groceries' },
  { id: 't13', date: '2026-11-13', desc: 'Fuel — family car', amount: 45.0, kind: 'expense', cat: 'Transport' },
  { id: 't14', date: '2026-11-14', desc: 'Lunch with friends', amount: 28.4, kind: 'expense', cat: 'Dining Out' },
  { id: 't15', date: '2026-11-15', desc: 'Freelance — design work', amount: 650, kind: 'income', cat: 'Freelance' },
  { id: 't16', date: '2026-11-15', desc: 'New shoes — Fadhly', amount: 52.0, kind: 'expense', cat: 'Shopping' },
  { id: 't17', date: '2026-11-16', desc: 'Water bill', amount: 31.8, kind: 'expense', cat: 'Utilities' },
  { id: 't18', date: '2026-11-18', desc: 'Weekly groceries — supermarket', amount: 104.55, kind: 'expense', cat: 'Groceries' },
  { id: 't19', date: '2026-11-19', desc: 'Dentist check-up', amount: 75.0, kind: 'expense', cat: 'Health' },
  { id: 't20', date: '2026-11-20', desc: 'Streaming subscription', amount: 12.99, kind: 'expense', cat: 'Entertainment' },
  { id: 't21', date: '2026-11-21', desc: 'Dinner out — weekend', amount: 54.2, kind: 'expense', cat: 'Dining Out' },
  { id: 't22', date: '2026-11-22', desc: 'Weekly groceries — market', amount: 91.7, kind: 'expense', cat: 'Groceries' },
  { id: 't23', date: '2026-11-23', desc: 'Ride-hailing x3', amount: 18.6, kind: 'expense', cat: 'Transport' },
  { id: 't24', date: '2026-11-24', desc: 'Online course — Python', amount: 39.0, kind: 'expense', cat: 'Education' },
  { id: 't25', date: '2026-11-25', desc: 'Winter jackets x2', amount: 118.0, kind: 'expense', cat: 'Shopping' },
  { id: 't26', date: '2026-11-26', desc: 'Weekly groceries — supermarket', amount: 97.85, kind: 'expense', cat: 'Groceries' },
  { id: 't27', date: '2026-11-27', desc: 'Takeaway dinner', amount: 32.5, kind: 'expense', cat: 'Dining Out' },
  // October 2026 — last month, for the reports page
  { id: 't28', date: '2026-10-01', desc: 'Monthly salary — PT Nusantara', amount: 4200, kind: 'income', cat: 'Salary' },
  { id: 't29', date: '2026-10-01', desc: 'Rent — apartment', amount: 1450, kind: 'expense', cat: 'Housing' },
  { id: 't30', date: '2026-10-05', desc: 'Groceries — month total', amount: 486.2, kind: 'expense', cat: 'Groceries' },
  { id: 't31', date: '2026-10-08', desc: 'Electricity + water', amount: 118.4, kind: 'expense', cat: 'Utilities' },
  { id: 't32', date: '2026-10-12', desc: 'Fuel + transit', amount: 96.3, kind: 'expense', cat: 'Transport' },
  { id: 't33', date: '2026-10-15', desc: 'Freelance — design work', amount: 420, kind: 'income', cat: 'Freelance' },
  { id: 't34', date: '2026-10-18', desc: 'Dining out — month total', amount: 164.7, kind: 'expense', cat: 'Dining Out' },
  { id: 't35', date: '2026-10-22', desc: 'School fees', amount: 210.0, kind: 'expense', cat: 'Education' },
  { id: 't36', date: '2026-10-25', desc: 'Clothes + household', amount: 187.5, kind: 'expense', cat: 'Shopping' },
  { id: 't37', date: '2026-10-28', desc: 'Entertainment — month total', amount: 96.0, kind: 'expense', cat: 'Entertainment' },
  { id: 't38', date: '2026-10-29', desc: 'Clinic visit', amount: 64.0, kind: 'expense', cat: 'Health' },
  // June–September 2026 — earlier months, for the six-month charts
  { id: 't39', date: '2026-06-01', desc: 'Monthly salary — PT Nusantara', amount: 4200, kind: 'income', cat: 'Salary' },
  { id: 't40', date: '2026-06-01', desc: 'Rent — apartment', amount: 1450, kind: 'expense', cat: 'Housing' },
  { id: 't41', date: '2026-06-06', desc: 'Groceries — month total', amount: 512.4, kind: 'expense', cat: 'Groceries' },
  { id: 't42', date: '2026-06-10', desc: 'Utilities + transit', amount: 214.6, kind: 'expense', cat: 'Utilities' },
  { id: 't43', date: '2026-06-15', desc: 'Freelance — design work', amount: 380, kind: 'income', cat: 'Freelance' },
  { id: 't44', date: '2026-06-18', desc: 'Dining + entertainment', amount: 189.3, kind: 'expense', cat: 'Dining Out' },
  { id: 't45', date: '2026-07-01', desc: 'Monthly salary — PT Nusantara', amount: 4200, kind: 'income', cat: 'Salary' },
  { id: 't46', date: '2026-07-01', desc: 'Rent — apartment', amount: 1450, kind: 'expense', cat: 'Housing' },
  { id: 't47', date: '2026-07-06', desc: 'Groceries — month total', amount: 498.75, kind: 'expense', cat: 'Groceries' },
  { id: 't48', date: '2026-07-10', desc: 'Utilities + transit', amount: 201.2, kind: 'expense', cat: 'Utilities' },
  { id: 't49', date: '2026-07-14', desc: 'Freelance — design work', amount: 510, kind: 'income', cat: 'Freelance' },
  { id: 't50', date: '2026-07-20', desc: 'Shopping + health', amount: 156.8, kind: 'expense', cat: 'Shopping' },
  { id: 't51', date: '2026-08-01', desc: 'Monthly salary — PT Nusantara', amount: 4200, kind: 'income', cat: 'Salary' },
  { id: 't52', date: '2026-08-01', desc: 'Rent — apartment', amount: 1450, kind: 'expense', cat: 'Housing' },
  { id: 't53', date: '2026-08-06', desc: 'Groceries — month total', amount: 521.1, kind: 'expense', cat: 'Groceries' },
  { id: 't54', date: '2026-08-10', desc: 'Utilities + transit', amount: 228.9, kind: 'expense', cat: 'Utilities' },
  { id: 't55', date: '2026-08-16', desc: 'School fees', amount: 145.0, kind: 'expense', cat: 'Education' },
  { id: 't56', date: '2026-08-19', desc: 'Dining out — month total', amount: 172.4, kind: 'expense', cat: 'Dining Out' },
  { id: 't57', date: '2026-09-01', desc: 'Monthly salary — PT Nusantara', amount: 4200, kind: 'income', cat: 'Salary' },
  { id: 't58', date: '2026-09-01', desc: 'Rent — apartment', amount: 1450, kind: 'expense', cat: 'Housing' },
  { id: 't59', date: '2026-09-06', desc: 'Groceries — month total', amount: 489.6, kind: 'expense', cat: 'Groceries' },
  { id: 't60', date: '2026-09-10', desc: 'Utilities + transit', amount: 196.75, kind: 'expense', cat: 'Utilities' },
  { id: 't61', date: '2026-09-15', desc: 'Freelance — design work', amount: 290, kind: 'income', cat: 'Freelance' },
  { id: 't62', date: '2026-09-20', desc: 'Entertainment + shopping', amount: 203.5, kind: 'expense', cat: 'Shopping' },
];

const SEED_BUDGETS = {
  Groceries: 600,
  Housing: 1450,
  Utilities: 260,
  Transport: 220,
  'Dining Out': 250,
  Entertainment: 150,
  Health: 200,
  Education: 180,
  Shopping: 300,
  Other: 120,
};

const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 5000, saved: 3250, note: 'Six months of rent, just in case.' },
  { id: 'g2', name: 'Family holiday — Bali', target: 2400, saved: 980, note: 'Flights and a week by the beach.' },
  { id: 'g3', name: 'New laptop for school', target: 1200, saved: 640, note: 'For Fadhlan and Fadhly to learn coding.' },
];

const KEY = 'rumahbudget-v1';

function seed() {
  return {
    transactions: SEED_TX.map((t) => ({ ...t })),
    budgets: { ...SEED_BUDGETS },
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const data = JSON.parse(raw);
    if (!Array.isArray(data.transactions) || typeof data.budgets !== 'object') return seed();
    return data;
  } catch {
    return seed();
  }
}

export function saveStore(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function resetStore() {
  const data = seed();
  saveStore(data);
  return data;
}

// ---- small helpers the views share ----

export function money(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function monthOf(dateStr) {
  return dateStr.slice(0, 7); // '2026-11'
}

export function monthName(ym) {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' });
}

export function spentByCategory(transactions, ym) {
  const out = {};
  for (const c of CATEGORIES) out[c] = 0;
  for (const t of transactions) {
    if (t.kind === 'expense' && monthOf(t.date) === ym) out[t.cat] = (out[t.cat] || 0) + t.amount;
  }
  return out;
}

export function monthTotals(transactions, ym) {
  let income = 0;
  let spending = 0;
  for (const t of transactions) {
    if (monthOf(t.date) !== ym) continue;
    if (t.kind === 'income') income += t.amount;
    else spending += t.amount;
  }
  return { income, spending, saved: income - spending };
}

export function monthsList(transactions) {
  const set = new Set(transactions.map((t) => monthOf(t.date)));
  return [...set].sort().reverse();
}

export function newId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
}
