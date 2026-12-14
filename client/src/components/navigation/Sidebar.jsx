import { NavLink } from "react-router-dom";

const links = [{ path: "/", label: "Dashboard" }];

function Sidebar() {

  return (
    <aside className="sidebar">
      <h2>MMP</h2>
      <p className="sidebar-role">Learning UI Shell</p>
      <nav>
        {links.map((link) => (
          <NavLink key={link.path} to={link.path} className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
