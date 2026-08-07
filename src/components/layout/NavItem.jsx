import { NavLink } from "react-router-dom";

function NavItem({ icon: Icon, title, path }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `group flex h-12 items-center gap-5 rounded-xl px-6 transition-all duration-200 ${
          isActive ? "shadow-sm" : ""
        }`
      }
      style={({ isActive }) => ({
        background: isActive ? "var(--bg-hover)" : "transparent",
        color: isActive
          ? "var(--text-primary)"
          : "var(--text-secondary)",
      })}
    >
      {({ isActive }) => (
        <>
          {/* Active Indicator */}
          <div
            className="h-7 w-1 rounded-full transition-all duration-200"
            style={{
              background: isActive ? "var(--accent)" : "transparent",
            }}
          />

          {/* Icon */}
          <Icon
            size={22}
            style={{
              color: isActive
                ? "var(--accent)"
                : "var(--text-secondary)",
            }}
            className="transition-colors duration-200 group-hover:text-[var(--accent)]"
          />

          {/* Text */}
          <span
            className="text-[17px] font-medium tracking-wide transition-colors duration-200"
            style={{
              color: isActive
                ? "var(--text-primary)"
                : "var(--text-secondary)",
            }}
          >
            {title}
          </span>
        </>
      )}
    </NavLink>
  );
}

export default NavItem;