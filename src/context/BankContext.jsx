import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const BankContext=createContext(null);
export const ACCOUNT={bankName:'Nova Bank',title:'Bank Management System',holder:'Arifur Rahaman',accountNumber:'1002 3456 7890',accountType:'Savings Account',openingBalance:10000};
const KEY='nova-bank-state-v1';
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&typeof s.balance==='number'&&Array.isArray(s.transactions))return s;}catch{}return{balance:ACCOUNT.openingBalance,transactions:[]};}
export function BankProvider({children}){
 const [state,setState]=useState(load);
 const [dark,setDark]=useState(()=>localStorage.getItem('nova-bank-dark')==='1');
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(state));},[state]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('nova-bank-dark',dark?'1':'0');},[dark]);
 const totals=useMemo(()=>({deposits:state.transactions.filter(t=>t.type==='Deposit').reduce((a,t)=>a+t.amount,0),withdrawals:state.transactions.filter(t=>t.type==='Withdrawal').reduce((a,t)=>a+t.amount,0),count:state.transactions.length}),[state.transactions]);
 function transact(type,amount){
   const amt=Number(amount);
   if(!amount||Number.isNaN(amt)||amt<=0)return{ok:false,message:'Please enter an amount greater than 0.'};
   if(type==='Withdrawal'&&amt>state.balance)return{ok:false,message:'Insufficient balance for this withdrawal.'};
   const balance=type==='Deposit'?state.balance+amt:state.balance-amt;
   const tx={id:Date.now()+Math.random(),type,amount:amt,date:new Date().toISOString(),balanceAfter:balance};
   setState(s=>({balance,transactions:[tx,...s.transactions]}));
   return{ok:true,message:type==='Deposit'?`Successfully deposited ${formatMoney(amt)}.`:`Successfully withdrew ${formatMoney(amt)}.`};
 }
 function clearHistory(){setState(s=>({...s,transactions:[]}));}
 function resetAccount(){setState({balance:ACCOUNT.openingBalance,transactions:[]});}
 return <BankContext.Provider value={{...ACCOUNT,balance:state.balance,transactions:state.transactions,totals,deposit:a=>transact('Deposit',a),withdraw:a=>transact('Withdrawal',a),clearHistory,resetAccount,dark,toggleDark:()=>setDark(d=>!d)}}>{children}</BankContext.Provider>;
}
export function useBank(){const c=useContext(BankContext);if(!c)throw new Error('useBank must be used within BankProvider');return c;}
export function formatMoney(n){return '৳'+Number(n).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});}
