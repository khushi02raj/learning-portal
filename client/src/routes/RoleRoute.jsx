import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { getUserDetails } from "../store/auth/selector";

const RoleRoute = ({ children, allowedRoles }) => {
  const role = useSelector(getUserDetails)?.role;
  return allowedRoles.includes(role) ? children : <Navigate to="/" replace />;
};

export default RoleRoute;
