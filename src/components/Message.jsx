export default function Message({message}){if(!message)return null;return <p className={`message ${message.type}`} role={message.type==='error'?'alert':'status'}>{message.text}</p>;}
