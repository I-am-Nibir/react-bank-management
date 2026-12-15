import { useMemo,useState } from 'react';
import { useBank } from '../context/BankContext.jsx';import TransactionList from '../components/TransactionList.jsx';import Button from '../components/Button.jsx';
export default function Transactions(){const{transactions,clearHistory,resetAccount}=useBank();const[filter,setFilter]=useState('All');const[query,setQuery]=useState('');
const shown=useMemo(()=>transactions.filter(t=>(filter==='All'||t.type===filter)&&(t.type.toLowerCase().includes(query.toLowerCase())||String(t.amount).includes(query))),[transactions,filter,query]);
return(<><h1>Transaction History</h1><div className="toolbar">
<input aria-label="Search transactions" placeholder="Search type or amount" value={query} onChange={e=>setQuery(e.target.value)}/>
<select aria-label="Filter transactions" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Deposit</option><option>Withdrawal</option></select>
<Button onClick={()=>{if(confirm('Clear transaction history?'))clearHistory();}}>Clear History</Button>
<Button onClick={()=>{if(confirm('Reset account to opening balance?'))resetAccount();}}>Reset Account</Button></div>
{transactions.length===0?<p className="empty">No transactions yet</p>:shown.length===0?<p className="empty">No matching transactions</p>:<TransactionList transactions={shown}/>}</>);}
