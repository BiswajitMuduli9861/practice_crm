import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="page-message">Checking your session…</p>;
  }

  return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
