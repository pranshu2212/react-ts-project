import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function AddItem() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    desc: "",
    price: "",
    discount: "",
    category: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("desc", form.desc);
      fd.append("price", form.price);
      fd.append("discount", form.discount);
      fd.append("category", form.category);

      if (image) {
        fd.append("img", image);
      }

const res = await fetch(`${API_URL}/items`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    Accept: "application/json",
  },
  body: fd,
});

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || JSON.stringify(data));
        setLoading(false);
        return;
      }

      alert("Item added successfully");
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>Add Item</h2>

      <form onSubmit={submit}>
        <input name="name" placeholder="Name" required onChange={handleChange} />
        <textarea name="desc" placeholder="Description" required onChange={handleChange} />
        <input type="number" name="price" placeholder="Price" required onChange={handleChange} />
        <input type="number" name="discount" placeholder="Discount" onChange={handleChange} />
        <input name="category" placeholder="Category" onChange={handleChange} />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Item"}
        </button>
      </form>
    </div>
  );
}
