# RumahBudget — Household Budget Planner

![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/viperboyz/household-budget-site-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/viperboyz/household-budget-site-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

RumahBudget is a household budget site that runs entirely offline from its
own static files, on a desktop and on a phone. It helps the Hartono family
plan its month: income, spending, budgets, savings goals and reports.

## What it does

- **Dashboard** — income, spending, savings and what is left to spend, a
  spending-by-category chart, income vs spending over six months, budgets to
  watch, recent transactions and savings goals at a glance.
- **Transactions** — add, edit, delete and search every income and expense,
  filtered by month, category and type.
- **Budgets** — a monthly limit for every category, with live progress bars
  and a warning when a category goes over.
- **Goals** — savings goals with progress, add money to a goal, or start a
  new one.
- **Reports** — month-by-month income vs spending, a category breakdown, and
  plain-language insights about the month.

All figures are stored in the browser (localStorage) — nothing leaves the
device, and the site loads nothing from the network.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser.

## Entry

Built for the [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457)
bounty on [make.fun](https://make.fun). The entry program is `main.ts`
(Node 22, standard library only): it copies `app/` and `screenshots/` to
the output directory and writes `dossier.json`.

License: MIT.
