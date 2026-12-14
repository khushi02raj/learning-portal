import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { getIsLoggedIn } from "../store/auth/selector";

function ProtectedRoute({ children }) {
const isAuthenticated = useSelector(getIsLoggedIn);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;
