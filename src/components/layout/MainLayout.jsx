import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function MainLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <main
        className="flex-1 overflow-auto p-8"
        style={{
          background: "var(--bg-main)",
          color: "var(--text-primary)",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;