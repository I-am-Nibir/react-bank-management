import TransactionItem from './TransactionItem.jsx';
export default function TransactionList({transactions}){if(!transactions.length)return <p className="empty">No transactions yet</p>;
return <ul className="tx-list">{transactions.map(tx=><TransactionItem key={tx.id} tx={tx}/>)}</ul>;}
