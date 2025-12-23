import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL, apiFetch } from "../api";

const IMG_BASE = "http://127.0.0.1:8000/storage/";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch(`${API_URL}/items/${id}`)
      .then((res) => res.json())
      .then((data) => {
        // ✅ FIX: handle Laravel response
        setItem(data.data ?? data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (!item) return <p style={{ textAlign: "center" }}>Item not found</p>;

  const imageUrl = item.img
    ? IMG_BASE + item.img
    : "https://via.placeholder.com/600x350?text=No+Image";

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto" }}>
      <h2 style={{ textAlign: "center" }}>Item Details</h2>

      <div style={{ background: "#fff", borderRadius: "12px", overflow: "hidden" }}>
        <img
          src={imageUrl}
          alt={item.name}
          style={{ width: "100%", height: "300px", objectFit: "cover" }}
        />

        <div style={{ padding: "20px" }}>
          <h3>{item.name}</h3>
          <p><b>Description:</b><br />{item.desc}</p>
          <p><b>Price:</b> ₹ {item.price}</p>

          {item.discount && <p><b>Discount:</b> {item.discount}%</p>}
          {item.category && <p><b>Category:</b> {item.category}</p>}

          <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
            <button onClick={() => navigate(-1)}>Back</button>
            <button onClick={() => navigate(`/edit/${item.id}`)}>Edit</button>
          </div>
        </div>
      </div>
    </div>
  );
}
