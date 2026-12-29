import '../assets/styles/Layout.css';
import { useEffect, useState } from 'react';
import { useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import ChatBot from './chat/ChatBot';
import { RecordsProvider } from './chat/Records';
import { TITLES } from '../nav';

const ROLES = [["Owner","dashboard"],["Plant","zmap"],["Trade","orders"],["Finance","finance"],["Compliance","compliance"]];
const THEMES = [["bizoop","🔷 Bizoop"],["dark","🌙 Dark"],["classic","🕰 Classic"]];
const ALERTS = [{"level":"crit","text":"BRCGS certificate expires in 28 days","to":"compliance"},{"level":"warn","text":"Chamber 3 temperature deviation (-18.2°C vs -22°C)","to":"coldstorage"},{"level":"warn","text":"LC-0092 expires in 5 days","to":"finance"},{"level":"crit","text":"Lot PL-0309 quarantined — Salmonella detected","to":"qaqc"},{"level":"info","text":"CON-0057: Bill of Lading still pending","to":"shipping"},{"level":"warn","text":"Vendor payouts due — review payables","to":"vendors"},{"level":"warn","text":"Vendor slips awaiting Accounts rate","to":"zpurchase"},{"level":"info","text":"Funding open — interest accruing on ORD-1042","to":"lifecycle"},{"level":"info","text":"Receiving variance beyond ±1% — check the Receiving area","to":"zreceiving"},{"level":"info","text":"Review production runs & P&L for ORD-1042","to":"prodrun"}];

export default function Layout() {
  const id = useLocation().pathname.split('/')[1];
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => localStorage.getItem('bz-theme') || 'bizoop');
  const [rail, setRail] = useState(false);
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState(false);
  const { user } = useSelector((state) => state.authAdmin);

const [userName, setUserName] = useState("User");
const [userInitials, setUserInitials] = useState("U");

useEffect(() => {
  if (user) {
    const name = user.name || user.userName || "User";

    setUserName(name);

    const initials = name
      .split(" ")
      .filter(Boolean)
      .map((word) => word.charAt(0))
      .join("")
      .substring(0, 2)
      .toUpperCase();

    setUserInitials(initials);
  }
}, [user]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bz-theme', theme);
  }, [theme]);
  useEffect(() => { document.body.classList.toggle('rail', rail); }, [rail]);
  useEffect(() => { setOpen(false); }, [id]);

  return (
    <>
    <RecordsProvider>
      <Sidebar />
      <div id="main">
        <header id="topbar">
          <div id="tb-left">
            <button id="rail-btn" onClick={() => setRail(!rail)}>☰</button>
            <div className="page-title" id="page-title">{TITLES[id]}</div>
            <div className="role-tabs">
              {ROLES.map(([label, to]) => <button key={to} className={id === to ? 'on' : ''} onClick={() => navigate('/' + to)}>{label}</button>)}
            </div>
          </div>
          <div className="topbar-right">
            <button className="btn btn-primary btn-sm" onClick={() => setChat(!chat)}>💬 Quick Entry</button>
            <div id="theme-sw">
              {THEMES.map(([t, label]) => <button key={t} className={theme === t ? 'on' : ''} onClick={() => setTheme(t)}>{label}</button>)}
            </div>
            <span className="alert-badge" onClick={() => setOpen(!open)}>🔔 Action Centre · {ALERTS.length}</span>
            <span className="badge">FY 2025-26</span>
            <div className="user-chip"><div className="user-avatar">{userInitials}</div>{userName}</div>
          </div>
        </header>
        <div id="content"><Outlet /></div>
      </div>
      <div id="ac-panel" className={open ? 'open' : ''}>
        <h4>🔔 Action Centre</h4>
        {ALERTS.map((a) => (
          <div key={a.text} className="ac-i" onClick={() => { navigate('/' + a.to); setOpen(false); }}>
            <i className={a.level} /><span>{a.text}</span>
          </div>
        ))}
      </div>
      <ChatBot open={chat} onToggle={() => setChat((c) => !c)} />
    </RecordsProvider>
    </>
  );
}
