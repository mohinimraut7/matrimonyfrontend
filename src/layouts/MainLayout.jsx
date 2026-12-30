import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import FloatingChatIcon from "../components/FloatingChatIcon.jsx";
import ScrollToTop from "../components/ScrollToTop.jsx";
import ScrollTopButton from "../components/ScrollTopButton.jsx";
import { useProfile } from "../context/ProfileContext"; // 🆕

const CHAT_ROUTES = ["/chat", "/chats"];

export default function MainLayout() {
  const location = useLocation();
  const isChatPage = CHAT_ROUTES.some(route => location.pathname.startsWith(route));

  // 🆕 Chat फक्त login + चालू plan असेल तरच
  const { profileData, isLoggedIn } = useProfile();
  const planActive = isLoggedIn && profileData.paymentStatus === "paid" && new Date(profileData.paymentExpiresAt || 0) > new Date();

  return (
    <>
      <ScrollToTop/>
      <ScrollTopButton/>
      <Navbar />
      <Outlet />

      {!isChatPage && planActive && <FloatingChatIcon />}
      {!isChatPage && <Footer />}

    </>
  );
}