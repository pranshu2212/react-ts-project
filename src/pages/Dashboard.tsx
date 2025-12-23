import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL, apiFetch } from "../api";
import ItemCard from "../components/ItemCard";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /* ---------- LOAD USER ---------- */
  useEffect(() => {
    apiFetch(`${API_URL}/user`)
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => setUser(data))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate]);

  /* ---------- LOAD ITEMS ---------- */
const loadItems = async () => {
  try {
    const res = await apiFetch(`${API_URL}/items`);
    if (!res.ok) throw new Error("Unauthorized");

    const data = await res.json();

    setItems(Array.isArray(data) ? data : []);
  } catch (err) {
    console.error(err);
    setItems([]);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    loadItems();
  }, []);

  /* ---------- DELETE ITEM ---------- */
  const deleteItem = async (id: number) => {
    if (!window.confirm("Are you sure?")) return;

    await apiFetch(`${API_URL}/items/${id}`, {
      method: "DELETE",
    });

    loadItems();
  };

  /* ---------- LOGOUT ---------- */
const logout = () => {
  localStorage.removeItem("token");
  navigate("/");
};

  /* ---------- LOADING ---------- */
  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Dashboard</h2>

      {user && (
        <h3 style={{ textAlign: "center" }}>
          Welcome, {user.name}
        </h3>
      )}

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

      {/* ---------- ITEMS GRID ---------- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "30px",
          maxWidth: "900px",
          margin: "0 auto 40px",
        }}
      >
        {items.length === 0 && (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
            No items found
          </p>
        )}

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
    </div>
  );
}
