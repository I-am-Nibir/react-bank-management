import { NavLink } from 'react-router-dom';
import { useBank } from '../context/BankContext.jsx';
export default function Navbar(){const{bankName,dark,toggleDark}=useBank();const cls=({isActive})=>isActive?'nav-link active':'nav-link';
return(<header className="navbar"><NavLink to="/" className="brand">🏦 {bankName}</NavLink><nav>
<NavLink to="/" end className={cls}>Dashboard</NavLink><NavLink to="/deposit" className={cls}>Deposit</NavLink><NavLink to="/withdraw" className={cls}>Withdraw</NavLink><NavLink to="/transactions" className={cls}>Transaction History</NavLink>
<button className="theme-btn" onClick={toggleDark} aria-label="Toggle dark mode">{dark?'☀️ Light':'🌙 Dark'}</button></nav></header>);}
