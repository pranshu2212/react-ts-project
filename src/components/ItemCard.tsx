import { useNavigate } from "react-router-dom";

/* ---------- TYPES ---------- */
type Item = {
  id: number;
  name: string;
  price: number;
  img?: string | null;
};

type ItemCardProps = {
  item: Item;
  onDelete: (id: number) => void;
};

const IMG_BASE = "http://127.0.0.1:8000/storage/";

export default function ItemCard({ item, onDelete }: ItemCardProps) {
  const navigate = useNavigate();

  const imageUrl = item.img
    ? IMG_BASE + item.img
    : "https://via.placeholder.com/400x250?text=No+Image";

  const handleDelete = () => {
    if (window.confirm(`Delete "${item.name}" ?`)) {
      onDelete(item.id);
    }
  };

  return (
    <div style={card}>
      <img src={imageUrl} alt={item.name} style={image} />

      <div style={content}>
        <h3 style={name}>{item.name}</h3>
        <p style={price}>₹ {item.price}</p>

        <div style={actions}>
          <button
            style={btn("#0d6efd")}
            onClick={() => navigate(`/item/${item.id}`)}
          >
            View
          </button>

          <button
            style={btn("#f0ad4e")}
            onClick={() => navigate(`/edit/${item.id}`)}
          >
            Edit
          </button>

          <button
            style={btn("#dc3545")}
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const card = {
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  overflow: "hidden",
};

const image = {
  width: "100%",
  height: "200px",
  objectFit: "cover" as const,
};

const content = {
  padding: "14px",
  textAlign: "center" as const,
};

const name = {
  color: "#000",
  fontSize: "18px",
  fontWeight: "600",
  marginBottom: "6px",
};

const price = {
  color: "#000",
  fontSize: "16px",
  fontWeight: "bold",
  marginBottom: "12px",
};

const actions = {
  display: "flex",
  gap: "8px",
};

const btn = (bg: string) => ({
  flex: 1,
  padding: "6px",
  background: bg,
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "13px",
});
