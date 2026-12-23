import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { COURSE_EDITORS } from "../../constants/roles";
import { getUserDetails } from "../../store/auth/selector";

const links = [
  { path: "/", label: "Dashboard" },
  {
    path: "/courses/new",
    label: "Create course",
    allowedRoles: COURSE_EDITORS,
  },
];

function Sidebar() {
  const role = useSelector(getUserDetails)?.role;
  const visibleLinks = links.filter(
    ({ allowedRoles }) => !allowedRoles || allowedRoles.includes(role),
  );

  return (
    <aside className="sidebar">
      <h2>MMP</h2>
      <p className="sidebar-role">Learning UI Shell</p>
      <nav>
        {visibleLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
