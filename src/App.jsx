import AppRoutes from "./routes/AppRoutes";
import { ProfileProvider } from "./context/ProfileContext";
import SessionTimeout from "./components/SessionTimeout"; // 🆕

export default function App() {
  return (
    
      <div style={{ minHeight: "100vh", backgroundColor: "#f9f7f4" }}>
        <SessionTimeout />
        <AppRoutes />
      </div>
    
  );
}