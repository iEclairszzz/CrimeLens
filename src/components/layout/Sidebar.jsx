import Logo from "./Logo";
import DetectiveCard from "./DetectiveCard";
import NavItem from "./NavItem";
import ThemeToggle from "./ThemeToggle";

import { navigation } from "../../data/navigation";

function Sidebar() {
  return (
    <aside
      className="flex h-screen w-72 flex-col justify-between border-r"
      style={{
        background: "var(--bg-sidebar)",
        borderColor: "var(--border)",
      }}
    >
      <div>
        <Logo />

        <nav className="flex flex-col gap-5 px-3 mt-12">
          {navigation.map((item) => (
            <NavItem key={item.path} {...item} />
          ))}
        </nav>
      </div>

      <div>
        <ThemeToggle />
        <DetectiveCard />
      </div>
    </aside>
  );
}

export default Sidebar;
