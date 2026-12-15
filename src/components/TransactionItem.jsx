import { formatMoney } from '../context/BankContext.jsx';
export default function TransactionItem({tx}){const dep=tx.type==='Deposit';return(<li className={`tx ${dep?'deposit':'withdrawal'}`}>
<span className="tx-type">{dep?'⬇ Deposit':'⬆ Withdrawal'}</span><span className="tx-amount">{dep?'+':'−'}{formatMoney(tx.amount)}</span>
<span>{new Date(tx.date).toLocaleString()}</span><span>Balance after: {formatMoney(tx.balanceAfter)}</span></li>);}
