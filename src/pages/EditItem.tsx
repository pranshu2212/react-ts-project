import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL, authHeader } from "../api";

const IMG_BASE = "http://127.0.0.1:8000/storage/";

export default function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState<any>({
    name: "",
    desc: "",
    price: "",
    discount: "",
    category: "",
    img: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);

  /* -------- LOAD ITEM -------- */
  useEffect(() => {
    fetch(`${API_URL}/items/${id}`, {
      headers: authHeader(),
    })
      .then((res) => res.json())
      .then((data) => {
        setForm(data);
        setLoading(false);
      });
  }, [id]);

  /* -------- INPUT CHANGE -------- */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* -------- UPDATE ITEM -------- */
  const updateItem = async (e: React.FormEvent) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("desc", form.desc);
    fd.append("price", form.price);
    fd.append("discount", form.discount);
    fd.append("category", form.category);

    if (image) {
      fd.append("img", image);
    }

    const res = await fetch(`${API_URL}/items/${id}`, {
      method: "POST", // Laravel update route POST hai
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        Accept: "application/json",
      },
      body: fd,
    });

    if (!res.ok) {
      alert("Update failed");
      return;
    }

    alert("Item updated successfully");
    navigate("/dashboard");
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  const imageUrl = form.img
    ? IMG_BASE + form.img
    : "https://via.placeholder.com/400x250?text=No+Image";

  return (
    <div style={container}>
      <h2>Edit Item</h2>

      <form onSubmit={updateItem} style={formStyle}>
        <input
          name="name"
          placeholder="Item Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="desc"
          placeholder="Description"
          value={form.desc}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="discount"
          placeholder="Discount"
          value={form.discount || ""}
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Category"
          value={form.category || ""}
          onChange={handleChange}
        />

        {/* CURRENT IMAGE */}
        <img src={imageUrl} style={imageStyle} />

        {/* NEW IMAGE */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
        />

        <div style={actions}>
          <button type="submit" style={btn("#0d6efd")}>
            Update
          </button>

          <button
            type="button"
            style={btn("#6c757d")}
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const container = {
  maxWidth: "450px",
  margin: "40px auto",
};

const formStyle = {
  display: "flex",
  flexDirection: "column" as const,
  gap: "10px",
};

const imageStyle = {
  width: "100%",
  height: "220px",
  objectFit: "cover" as const,
  borderRadius: "8px",
  marginTop: "10px",
};

const actions = {
  display: "flex",
  gap: "10px",
  marginTop: "10px",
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