import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import AccountPage from "./pages/DashBoard.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

const App = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="page-message">Loading your accountâ€¦</p>;
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/account" replace /> : <LoginPage />} />
      <Route path="/register" element={user ? <Navigate to="/account" replace /> : <RegisterPage />} />
      <Route path="/account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to={user ? "/account" : "/login"} replace />} />
    </Routes>
  );
};

export default App;

