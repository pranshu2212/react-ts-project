import { Link } from "react-router-dom";

export default function Header() {
  return (  
    <nav style={{ padding: "15px", background: "#222", color: "white" }}>
      <Link to="/" style={{ marginRight: "15px", color: "white" }}> HOME </Link>|
      <Link to="/signup" style={{ color: "white" }}> SIGNUP </Link> |
      <Link to="/login" style={{ marginRight: "15px", color: "white" }}> LOGIN </Link>  
    </nav>
  );
}
