import { createContext, useContext, useEffect, useState } from "react";
import { useProfile } from "./ProfileContext";
import axiosInstance from "../services/axiosInstance";

const ShortlistContext = createContext();

// 🆕 Shortlist आता server वर save होते — ज्याचे login त्यालाच त्याची shortlist दिसते
export function ShortlistProvider({ children }) {
  const { profileData, profileLoading, isLoggedIn } = useProfile();
  const userId = isLoggedIn ? profileData._id : undefined;

  const [shortlist, setShortlist] = useState([]);
  const [loadedFor, setLoadedFor] = useState(null);

  // Login बदलला किंवा payment झाले की पुन्हा load
  useEffect(() => {
    setShortlist([]);
    if (!userId) return;
    let cancelled = false;
    axiosInstance.get("/shortlist")
      .then(({ data }) => { if (!cancelled) setShortlist(data.shortlist); })
      .catch((err) => console.error("Shortlist fetch error:", err))
      .finally(() => { if (!cancelled) setLoadedFor(userId); });
    return () => { cancelled = true; };
  }, [userId, profileData.paymentExpiresAt]);

  const addToShortlist = (profile) => {
    if (isShortlisted(profile.id)) return;
    setShortlist((prev) => [...prev, profile]);
    axiosInstance.post(`/shortlist/${profile.id}`).catch((err) => {
      console.error("Shortlist add error:", err);
      setShortlist((prev) => prev.filter((p) => p.id !== profile.id));
    });
  };

  const removeFromShortlist = (id) => {
    const removed = shortlist.find((p) => p.id === id);
    if (!removed) return;
    setShortlist((prev) => prev.filter((p) => p.id !== id));
    axiosInstance.delete(`/shortlist/${id}`).catch((err) => {
      console.error("Shortlist remove error:", err);
      setShortlist((prev) => [...prev, removed]);
    });
  };

  const isShortlisted = (id) => {
    return shortlist.some((p) => p.id === id);
  };

  const shortlistLoading = isLoggedIn && (userId ? loadedFor !== userId : profileLoading);

  return (
    <ShortlistContext.Provider
      value={{ shortlist, addToShortlist, removeFromShortlist, isShortlisted, shortlistLoading }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}

export const useShortlist = () => useContext(ShortlistContext);
