import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL, apiFetch } from "../api";

const IMG_BASE = "http://127.0.0.1:8000/storage/";

export default function EditItem() {
  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    desc: "",
    price: "",
    discount: "",
    category: "",
    img: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);

  /* 🚨 GUARD: id missing */
  useEffect(() => {
    if (!id) {
      alert("Invalid item ID");
      navigate("/dashboard");
      return;
    }

    apiFetch(`${API_URL}/items/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const item = data.data ?? data;

        setForm({
          name: item.name || "",
          desc: item.desc || "",
          price: item.price || "",
          discount: item.discount || "",
          category: item.category || "",
          img: item.img || "",
        });

        setLoading(false);
      })
      .catch(() => {
        alert("Item not found");
        navigate("/dashboard");
      });
  }, [id, navigate]);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateItem = async (e: any) => {
    e.preventDefault();

    if (!id) return;

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("desc", form.desc);
    fd.append("price", form.price);
    fd.append("discount", form.discount || "");
    fd.append("category", form.category || "");

    if (image) fd.append("img", image);

    fd.append("_method", "PUT");

    const res = await apiFetch(`${API_URL}/items/${id}`, {
      method: "POST",
      body: fd,
    });

    if (!res.ok) {
      alert("Update failed");
      return;
    }

    alert("Item updated successfully");
    navigate("/dashboard");
  };

  if (loading) return <p>Loading...</p>;

  const imageUrl = form.img
    ? IMG_BASE + form.img
    : "https://via.placeholder.com/400x250?text=No+Image";

  return (
    <div style={{ maxWidth: "450px", margin: "40px auto" }}>
      <h2>Edit Item</h2>

      <form onSubmit={updateItem} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input name="name" value={form.name} onChange={handleChange} required />
        <textarea name="desc" value={form.desc} onChange={handleChange} required />
        <input type="number" name="price" value={form.price} onChange={handleChange} required />
        <input type="number" name="discount" value={form.discount} onChange={handleChange} />
        <input name="category" value={form.category} onChange={handleChange} />

        <img src={imageUrl} style={{ width: "100%", height: "220px", objectFit: "cover" }} />

        <input type="file" onChange={(e) => setImage(e.target.files?.[0] || null)} />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}
