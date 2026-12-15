import { useBank } from '../context/BankContext.jsx';import WithdrawForm from '../components/WithdrawForm.jsx';
export default function Withdraw(){const{balance,withdraw}=useBank();return(<><h1>Withdraw Money</h1><WithdrawForm balance={balance} onWithdraw={withdraw}/></>);}
