import '../assets/styles/Toast.css';
import { createContext, useContext, useRef, useState } from 'react';

const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState('');
  const timer = useRef();
  const show = (text) => {
    setMsg(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(''), 2500);
  };
  return (
    <ToastContext.Provider value={show}>
      {children}
      {msg && <div role="status" className="toast">{msg}</div>}
    </ToastContext.Provider>
  );
}
