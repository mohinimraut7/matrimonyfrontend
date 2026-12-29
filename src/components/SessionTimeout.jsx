import { useEffect } from "react";

// 🆕 15 मिनिटे काही activity नसेल तर auto logout
const IDLE_LIMIT = 15 * 60 * 1000;
const KEY = "lastActivity"; // localStorage — सर्व tabs साठी common
const EVENTS = ["mousemove", "mousedown", "keydown", "scroll", "touchstart"];

export default function SessionTimeout() {
  useEffect(() => {
    let lastWrite = 0;

    // Session संपले असेल तर logout करून true देतो
    const checkIdle = () => {
      const last = Number(localStorage.getItem(KEY));
      if (!localStorage.getItem("token") || !last || Date.now() - last < IDLE_LIMIT) return false;

      ["token", "user", "isLoggedIn", "userType", KEY].forEach(k => localStorage.removeItem(k));
      window.location.href = "/login";
      return true;
    };

    const onActivity = () => {
      const now = Date.now();
      if (now - lastWrite < 1000) return;
      if (checkIdle()) return;
      lastWrite = now;
      localStorage.setItem(KEY, String(now));
    };

    onActivity();
    EVENTS.forEach(e => window.addEventListener(e, onActivity, { capture: true, passive: true }));
    document.addEventListener("visibilitychange", checkIdle);
    const timer = setInterval(checkIdle, 10000);

    return () => {
      EVENTS.forEach(e => window.removeEventListener(e, onActivity, { capture: true }));
      document.removeEventListener("visibilitychange", checkIdle);
      clearInterval(timer);
    };
  }, []);

  return null;
}
