import { useContext, useEffect, useState } from "react";
import { MyContext } from "./MyContext.jsx";
import "./Sidebar.css";

const ACCOUNT_STORAGE_KEY = "sigmagpt-accounts";
const ACTIVE_ACCOUNT_KEY = "sigmagpt-active-account";

export default function Sidebar() {
  const { threads, setThreads, threadId, setThreadId, setMessages, startNewChat } = useContext(MyContext);
  const [profileOpen, setProfileOpen] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const [activeAccount, setActiveAccount] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/thread").then((response) => response.json()).then(setThreads).catch(console.error);
  }, [setThreads, threadId]);

  useEffect(() => {
    const savedAccounts = JSON.parse(localStorage.getItem(ACCOUNT_STORAGE_KEY) || "[]");
    const activeId = localStorage.getItem(ACTIVE_ACCOUNT_KEY);
    setAccounts(savedAccounts);
    setActiveAccount(savedAccounts.find((account) => account.id === activeId) || null);
  }, []);

  const saveAccounts = (nextAccounts, nextActiveAccount) => {
    localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(nextAccounts));
    if (nextActiveAccount) localStorage.setItem(ACTIVE_ACCOUNT_KEY, nextActiveAccount.id);
    else localStorage.removeItem(ACTIVE_ACCOUNT_KEY);
    setAccounts(nextAccounts);
    setActiveAccount(nextActiveAccount);
  };

  const addAccount = async () => {
    const name = window.prompt("Your name:");
    const email = name && window.prompt("Email address:");
    const password = email && window.prompt("Password (at least 8 characters):");
    if (!name?.trim() || !email?.trim() || !password) return;
    try {
      const response = await fetch("http://localhost:8000/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      const account = { ...data.user, token: data.token };
      saveAccounts([...accounts.filter((item) => item.id !== account.id), account], account);
      setProfileOpen(false);
    } catch (error) { alert(error.message || "Could not create account"); }
  };

  const login = async () => {
    const email = window.prompt("Email address:");
    const password = email && window.prompt("Password:");
    if (!email || !password) return;
    try {
      const response = await fetch("http://localhost:8000/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      const account = { ...data.user, token: data.token };
      saveAccounts([...accounts.filter((item) => item.id !== account.id), account], account);
      setProfileOpen(false);
    } catch (error) { alert(error.message || "Could not log in"); }
  };

  const switchAccount = (account) => { saveAccounts(accounts, account); setProfileOpen(false); };
  const logout = () => { saveAccounts(accounts, null); setProfileOpen(false); };
  const openChat = async (id) => { try { const response = await fetch(`http://localhost:8000/api/thread/${id}`); if (!response.ok) throw new Error(); setMessages(await response.json()); setThreadId(id); } catch { alert("Could not load this conversation"); } };
  const remove = async (event, id) => { event.stopPropagation(); await fetch(`http://localhost:8000/api/thread/${id}`, { method: "DELETE" }); setThreads((current) => current.filter((thread) => thread.threadId !== id)); if (id === threadId) startNewChat(); };
  const displayName = activeAccount?.name || "Signed out";

  return <aside className="sidebar">
    <button className="new-chat" onClick={startNewChat}><span>+</span> New chat</button>
    <section className="history"><p>Recent chats</p>{threads.length ? threads.map((thread) => <button className={thread.threadId === threadId ? "thread active" : "thread"} onClick={() => openChat(thread.threadId)} key={thread.threadId}><span>{thread.title}</span><i title="Delete chat" onClick={(event) => remove(event, thread.threadId)}>x</i></button>) : <small>Your chats will appear here</small>}</section>
    <div className="profile-area">
      {profileOpen && <div className="profile-popup">
        {accounts.map((account) => <button className={account.id === activeAccount?.id ? "account-option active-account" : "account-option"} key={account.id} onClick={() => switchAccount(account)}>{account.name}</button>)}
        <button onClick={addAccount}>+ Add account</button>
        {!activeAccount && <button onClick={login}>Log in</button>}
        {activeAccount && <button className="logout" onClick={logout}>Log out</button>}
      </div>}
      <button className="profile" onClick={() => setProfileOpen((open) => !open)}><b>{displayName.charAt(0).toUpperCase()}</b><span>{displayName}</span><i>...</i></button>
    </div>
  </aside>;
}
