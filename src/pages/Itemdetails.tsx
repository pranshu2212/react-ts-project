import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL, authHeader } from "../api";

const IMG_BASE = "http://127.0.0.1:8000/storage/";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/items/${id}`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((data) => {
        setItem(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

  if (!item) {
    return <p style={{ textAlign: "center" }}>Item not found</p>;
  }

  const imageUrl = item.img
    ? IMG_BASE + item.img
    : "https://via.placeholder.com/600x350?text=No+Image";

  return (
    <div style={container}>
      <h2 style={title}>Item Details</h2>

      <div style={card}>
        <img src={imageUrl} alt={item.name} style={image} />

        <div style={content}>
          <h3 style={name}>{item.name}</h3>

          <p style={field}>
            <strong>Description:</strong><br />
            {item.desc}
          </p>

          <p style={field}>
            <strong>Price:</strong> ₹ {item.price}
          </p>

          {item.discount && (
            <p style={field}>
              <strong>Discount:</strong> {item.discount}%
            </p>
          )}

          {item.category && (
            <p style={field}>
              <strong>Category:</strong> {item.category}
            </p>
          )}

          <p style={field}>
            <strong>Created At:</strong>{" "}
            {new Date(item.created_at).toLocaleString()}
          </p>

          <div style={actions}>
            <button style={btn("#0d6efd")} onClick={() => navigate(-1)}>
              Back
            </button>

            <button
              style={btn("#f0ad4e")}
              onClick={() => navigate(`/edit/${item.id}`)}
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const container = {
  maxWidth: "800px",
  margin: "40px auto",
  padding: "0 15px",
};

const title = {
  textAlign: "center" as const,
  marginBottom: "20px",
};

const card = {
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  overflow: "hidden",
};

const image = {
  width: "100%",
  height: "300px",
  objectFit: "cover" as const,
};

const content = {
  padding: "20px",
};

const name = {
  color: "#000",
  fontSize: "22px",
  fontWeight: "600",
  marginBottom: "15px",
};

const field = {
  color: "#000",
  fontSize: "15px",
  marginBottom: "10px",
  lineHeight: "1.5",
};

const actions = {
  display: "flex",
  gap: "10px",
  marginTop: "20px",
};

const btn = (bg: string) => ({
  flex: 1,
  padding: "10px",
  background: bg,
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
});
