import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/navigation/Sidebar";
import Topbar from "../components/navigation/Topbar";
import { useSelector, useDispatch } from "react-redux";
import { getUserDetails } from "../store/auth/selector";
import { authActions } from "../store/auth/slice";

function PortalLayout() {
  const user = useSelector(getUserDetails);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onLogout = async () => {
    try {
      const response = await fetch("/api/v1/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });

      if (!response.ok) throw new Error("Logout failed");

      dispatch(authActions.logout());
      navigate("/login");
    } catch {
      alert("Could not log out. Please try again.");
    }
  };
  return (
    <div className="portal-shell">
      <Sidebar />
      <div className="portal-main">
        <Topbar user={user} onLogout={onLogout} />
        <div className="page-wrap">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default PortalLayout;
