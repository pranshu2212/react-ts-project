import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL, authHeader } from "../api";
import ItemCard from "../components/ItemCard";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/user`, { headers: authHeader() })
      .then((r) => r.json())
      .then(setUser);
  }, []);

  const loadItems = () => {
    fetch(`${API_URL}/items`, { headers: authHeader() })
      .then((r) => r.json())
      .then(setItems);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const deleteItem = async (id: number) => {
    await fetch(`${API_URL}/items/${id}`, {
      method: "DELETE",
      headers: authHeader(),
    });
    loadItems();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Dashboard</h2>

      {user ? (
        <>
          <h3 style={{ textAlign: "center" }}>Welcome, {user.name}</h3>

          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <button
              onClick={() => navigate("/add-item")}
              style={{
                padding: "10px 20px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              + Add Item
            </button>
          </div>

          {/* 🔴 GRID FIX HERE */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "30px",
              maxWidth: "900px",
              margin: "0 auto 40px",
            }}
          >
            {items.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onDelete={deleteItem}
              />
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              onClick={logout}
              style={{
                padding: "10px 20px",
                background: "#d9534f",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        </>
      ) : (
        <p style={{ textAlign: "center" }}>Loading...</p>
      )}
    </div>
  );
}
