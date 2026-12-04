import { NavLink } from "react-router-dom";
import "./Sidebar.css";

// App also uses these destinations to create placeholder routes.
export const navigationOptions = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Products", path: "/products" },
  { label: "Categories", path: "/categories" },
  { label: "Suppliers", path: "/suppliers" },
  { label: "Stock Movements", path: "/stock-movements" },
  { label: "Reports", path: "/reports" },
  { label: "Settings", path: "/settings" },
] as const;

const Sidebar = () => {
  return (
    <aside className="sidebar" aria-label="Sidebar">
      <h2 className="sidebar__heading">Navigation</h2>
      <ul className="sidebar__options">
        {navigationOptions.map(({ label, path }) => (
          <li key={path}>
            <NavLink to={path}>{label}</NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
