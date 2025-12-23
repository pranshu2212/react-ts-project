import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  // 🔒 Pages where header should NOT appear
  const hideHeaderRoutes = [
    "/dashboard",
    "/add-item",
  ];

  const isItemRoute =
    location.pathname.startsWith("/edit/") ||
    location.pathname.startsWith("/item/");

  if (hideHeaderRoutes.includes(location.pathname) || isItemRoute) {
    return null;
  }

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/signup">Signup</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}
