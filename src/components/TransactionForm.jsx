import { useEffect,useRef,useState } from 'react';
import Button from './Button.jsx';import Message from './Message.jsx';import { formatMoney } from '../context/BankContext.jsx';
export default function TransactionForm({kind,balance,onSubmit,confirmBefore=false}){
 const [amount,setAmount]=useState('');const [message,setMessage]=useState(null);const [pending,setPending]=useState(null);const inputRef=useRef(null);
 useEffect(()=>{inputRef.current?.focus();},[]);
 function doSubmit(value){const r=onSubmit(value);setMessage({type:r.ok?'success':'error',text:r.message});if(r.ok)setAmount('');setPending(null);inputRef.current?.focus();}
 function handle(e){e.preventDefault();const amt=Number(amount);
   if(!amount||Number.isNaN(amt)||amt<=0){setMessage({type:'error',text:'Please enter an amount greater than 0.'});return;}
   if(kind==='Withdraw'&&amt>balance){setMessage({type:'error',text:'Insufficient balance for this withdrawal.'});return;}
   if(confirmBefore){setPending(amt);return;}doSubmit(amt);}
 return(<form className="card form" onSubmit={handle} noValidate>
  <label htmlFor="amount">{kind} Amount (BDT)</label>
  <input id="amount" ref={inputRef} type="number" min="0" step="0.01" placeholder="Enter amount" value={amount} onChange={e=>setAmount(e.target.value)}/>
  <small>Current balance: {formatMoney(balance)}</small>
  <Button type="submit" variant={kind==='Deposit'?'primary':'danger'}>{kind}</Button>
  <Message message={message}/>
  {pending!==null&&(<div className="modal-backdrop"><div className="modal" role="dialog" aria-modal="true"><h3>Confirm withdrawal</h3><p>Withdraw {formatMoney(pending)} from your account?</p><div className="row"><Button variant="danger" onClick={()=>doSubmit(pending)}>Confirm Withdraw</Button><Button type="button" onClick={()=>setPending(null)}>Cancel</Button></div></div></div>)}
 </form>);}
