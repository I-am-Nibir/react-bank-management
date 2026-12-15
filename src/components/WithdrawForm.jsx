import TransactionForm from './TransactionForm.jsx';
export default function WithdrawForm({balance,onWithdraw}){return <TransactionForm kind="Withdraw" balance={balance} onSubmit={onWithdraw} confirmBefore/>;}
