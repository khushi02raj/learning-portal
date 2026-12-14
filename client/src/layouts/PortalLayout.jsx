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

  const onLogout = () => {
    dispatch(authActions.logout());
    navigate("/login");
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
