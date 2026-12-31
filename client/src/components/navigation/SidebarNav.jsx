import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { BookOpen, GraduationCap, LayoutDashboard } from "lucide-react";
import { COURSE_EDITORS } from "@/constants/roles";
import { cn } from "@/lib/utils";
import { getUserDetails } from "@/store/auth/selector";

const links = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  {
    path: "/courses",
    label: "Courses",
    icon: BookOpen,
    allowedRoles: COURSE_EDITORS,
  },
];

function SidebarNav({ onNavigate }) {
  const role = useSelector(getUserDetails)?.role;
  const visibleLinks = links.filter(
    ({ allowedRoles }) => !allowedRoles || allowedRoles.includes(role),
  );

  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex items-center gap-2 px-2 font-semibold">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <GraduationCap className="size-5" aria-hidden="true" />
        </span>
        MMP Learning
      </div>
      <nav aria-label="Main" className="flex flex-col gap-1">
        {visibleLinks.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                isActive &&
                  "bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary",
              )
            }
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default SidebarNav;
