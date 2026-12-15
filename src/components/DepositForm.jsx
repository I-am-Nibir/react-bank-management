import TransactionForm from './TransactionForm.jsx';
export default function DepositForm({balance,onDeposit}){return <TransactionForm kind="Deposit" balance={balance} onSubmit={onDeposit}/>;}
