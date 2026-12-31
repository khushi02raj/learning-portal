import SidebarNav from "./SidebarNav";

function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-60 shrink-0 border-r bg-card md:block">
      <SidebarNav />
    </aside>
  );
}

export default Sidebar;
