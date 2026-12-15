import { Link } from 'react-router-dom';
import { useBank,formatMoney } from '../context/BankContext.jsx';
import DashboardCard from '../components/DashboardCard.jsx';import TransactionList from '../components/TransactionList.jsx';
export default function Dashboard(){const b=useBank();return(<>
<h1>{b.bankName} — {b.title}</h1><p className="welcome">Welcome, {b.holder}!</p>
<section className="card account"><h2>Account Information</h2><dl>
<div><dt>Account Holder</dt><dd>{b.holder}</dd></div><div><dt>Account Number</dt><dd>{b.accountNumber}</dd></div><div><dt>Account Type</dt><dd>{b.accountType}</dd></div></dl></section>
<div className="grid">
<DashboardCard label="Current Balance" value={formatMoney(b.balance)} accent="accent"/>
<DashboardCard label="Total Deposits" value={formatMoney(b.totals.deposits)}/>
<DashboardCard label="Total Withdrawals" value={formatMoney(b.totals.withdrawals)}/>
<DashboardCard label="Total Transactions" value={b.totals.count}/>
</div>
<div className="row"><Link className="btn primary" to="/deposit">Deposit Money</Link><Link className="btn danger" to="/withdraw">Withdraw Money</Link></div>
<h2>Recent Transactions</h2><TransactionList transactions={b.transactions.slice(0,5)}/>
</>);}
