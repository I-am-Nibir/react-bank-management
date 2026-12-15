import { useBank } from '../context/BankContext.jsx';import DepositForm from '../components/DepositForm.jsx';
export default function Deposit(){const{balance,deposit}=useBank();return(<><h1>Deposit Money</h1><DepositForm balance={balance} onDeposit={deposit}/></>);}
