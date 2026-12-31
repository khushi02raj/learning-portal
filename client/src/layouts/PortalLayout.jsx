import { Outlet, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Sidebar from "../components/navigation/Sidebar";
import Topbar from "../components/navigation/Topbar";
import { useSelector, useDispatch } from "react-redux";
import { getUserDetails } from "../store/auth/selector";
import { authActions } from "../store/auth/slice";
import { api } from "../store/baseApi";
import { useLogout } from "../store/services/authApi";

function PortalLayout() {
  const user = useSelector(getUserDetails);
  const dispatch = useDispatch();
  const [logoutRequest] = useLogout();
  const navigate = useNavigate();

  const onLogout = async () => {
    try {
      await logoutRequest().unwrap();

      dispatch(authActions.logout());
      dispatch(api.util.resetApiState());
      navigate("/login");
    } catch {
      toast.error("Could not log out. Please try again.");
    }
  };

  return (
    <div className="flex min-h-svh bg-muted/40">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar user={user} onLogout={onLogout} />
        <main className="mx-auto max-w-6xl p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default PortalLayout;
