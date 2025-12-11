import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { API_URL } from "../api";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  const items = [
    { id: 1, name: "PC", img: "/pc.jpg", desc: "High performance PC" },
    { id: 2, name: "Laptop", img: "/laptop.jpg", desc: "Portable powerful laptop" },
    { id: 3, name: "Mobile", img: "/mobile.jpg", desc: "Latest smartphone device" },
    { id: 4, name: "Headphone", img: "/headphone.jpg", desc: "High quality sound" },
  ];

  useEffect(() => {
    fetch(`${API_URL}/user`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      {user ? (
        <>
          <h3>Welcome, {user.name}</h3>

          <button
            onClick={logout}
            style={{
              padding: "8px 15px",
              background: "red",
              color: "white",
              border: "none",
              cursor: "pointer",
              marginBottom: "20px",
            }}
          >
            Logout
          </button>

          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  border: "1px solid #ccc",
                  width: "200px",
                  padding: "10px",
                  borderRadius: "6px",
                }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  style={{ width: "100%", height: "120px", objectFit: "cover" }}
                />
                <h4>{item.name}</h4>
                <p>{item.desc}</p>
                <Link to={`/item/${item.id}`}>View Details</Link>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
