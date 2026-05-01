import { useState } from "react";
import { useApp } from "../Context/AppContext";
import "./Toast.css";

const ICONS = { success: "✦", info: "◈", error: "✕" };

const Toast = () => {
  const { toasts, dismissToast } = useApp();
  const [exiting, setExiting] = useState([]);

  const handleDismiss = (id) => {
    setExiting(prev => [...prev, id]);
    setTimeout(() => dismissToast(id), 280);
  };

  if (!toasts.length) return null;

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`toast toast--${t.type} ${exiting.includes(t.id) ? "toast--exiting" : ""}`}
          onClick={() => handleDismiss(t.id)}
        >
          <span className="toast__icon">{ICONS[t.type] || ICONS.info}</span>
          <span className="toast__msg">{t.message}</span>
        </div>
      ))}
    </div>
  );
};

export default Toast;
