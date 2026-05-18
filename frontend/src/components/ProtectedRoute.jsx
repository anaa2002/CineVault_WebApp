import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { user, isCheckingAuth } = useAuth();

  if (isCheckingAuth) return <h1>Checking auth...</h1>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
}

export default ProtectedRoute;
