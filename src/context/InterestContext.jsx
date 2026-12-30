import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useProfile } from "./ProfileContext";
import axiosInstance from "../services/axiosInstance";

const InterestContext = createContext();

// 🆕 Interest आता server वर save होतो — फक्त पाठवणाऱ्याला आणि ज्याला पाठवला त्यालाच दिसतो
export function InterestProvider({ children }) {
  const { profileData, profileLoading, isLoggedIn } = useProfile();
  const userId = isLoggedIn ? profileData._id : undefined;

  const [interests, setInterests] = useState([]);                 // मी पाठवलेले
  const [receivedInterests, setReceivedInterests] = useState([]); // मला आलेले
  const [loadedFor, setLoadedFor] = useState(null);
  const requestNo = useRef(0); // जुना response आला तर दुर्लक्ष करण्यासाठी

  const refetchInterests = useCallback(async () => {
    const current = ++requestNo.current;
    if (!userId) return;
    try {
      const { data } = await axiosInstance.get("/interests");
      if (current !== requestNo.current) return;
      setInterests(data.sent);
      setReceivedInterests(data.received);
    } catch (err) {
      console.error("Interest fetch error:", err);
    } finally {
      if (current === requestNo.current) setLoadedFor(userId);
    }
  }, [userId]);

  // Login बदलला किंवा payment झाले की पुन्हा load
  useEffect(() => {
    setInterests([]);
    setReceivedInterests([]);
    refetchInterests();
  }, [refetchInterests, profileData.paymentExpiresAt]);

  const sendInterest = (profile) => {
    if (hasSentInterest(profile.id)) return;
    setInterests((prev) => [...prev, { ...profile, sentAt: Date.now() }]);
    axiosInstance.post(`/interests/${profile.id}`).catch((err) => {
      console.error("Interest send error:", err);
      setInterests((prev) => prev.filter((p) => p.id !== profile.id));
    });
  };

  const removeInterest = (id) => {
    const removed = interests.find((p) => p.id === id);
    if (!removed) return;
    setInterests((prev) => prev.filter((p) => p.id !== id));
    axiosInstance.delete(`/interests/${id}`).catch((err) => {
      console.error("Interest remove error:", err);
      setInterests((prev) => [...prev, removed]);
    });
  };

  const hasSentInterest = (id) => {
    return interests.some((p) => p.id === id);
  };

  const interestLoading = isLoggedIn && (userId ? loadedFor !== userId : profileLoading);

  return (
    <InterestContext.Provider
      value={{ interests, receivedInterests, sendInterest, removeInterest, hasSentInterest, refetchInterests, interestLoading }}
    >
      {children}
    </InterestContext.Provider>
  );
}

export const useInterest = () => useContext(InterestContext);
