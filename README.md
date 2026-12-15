# Nova Bank — Bank Management System (React + Vite)

Frontend-only Bank Management System built with React, Vite, React Router DOM, hooks, props, reusable components, and Context API. The balance is simulated; no backend or real money is involved.

## Features
- Dashboard: bank name/title, welcome message, account holder, account number, account type, current balance, total deposits, total withdrawals, total transactions, recent transactions
- Deposit: validated form (`useState`, `onSubmit`, `useRef` autofocus), rejects empty/zero/negative amounts, success message, immediate balance update
- Withdraw: validation, insufficient-balance error, confirmation modal before withdrawing, success/error messages
- Transaction History: type, amount, date/time, balance after transaction; different styles for deposits/withdrawals; “No transactions yet” empty state
- Navigation: Dashboard / Deposit / Withdraw / Transaction History with React Router `NavLink` active highlighting, consistent navbar
- Reusable components: `Navbar`, `DashboardCard`/`BalanceCard`, `TransactionForm` (reused by `DepositForm`/`WithdrawForm`), `TransactionList`, `TransactionItem`, `Button`, `Message`
- Bonuses: Context API (`BankContext`), localStorage persistence, search + filter history, clear history, reset account, dark mode, BDT currency formatting, responsive CSS

## Screenshots
Genuine screenshots are in `screenshots/` in the submission ZIP: dashboard, deposit success, withdraw confirmation, transaction history, mobile dashboard.

## Setup and run
```bash
npm install
npm run dev
```
Open the local URL Vite prints. Production build:
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
  components/ Navbar, DashboardCard, BalanceCard, TransactionForm,
              DepositForm, WithdrawForm, TransactionList,
              TransactionItem, Button, Message
  pages/      Dashboard, Deposit, Withdraw, Transactions
  context/    BankContext.jsx
  App.jsx  main.jsx  index.css
```

Opening balance is ৳10,000.00. Balance and transactions persist in browser localStorage; use Reset Account on the history page to restore the opening state.
