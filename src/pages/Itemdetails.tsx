import { useParams, useNavigate } from "react-router-dom";

export default function ItemDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const items = [
    {
      id: 1,
      title: "LAPTOP",
      image: "laptop.jpg",
      description: "High performance laptop with modern features.",
    },
    {
      id: 2,
      title: "MOBILE",
      image: "mobile.jpg",
      description: "Latest 5G smartphone with fast charging.",
    },
    {
      id: 3,
      title: "HEADPHONES",
      image: "headphone.jpg",
      description: "Noise cancelling headphones with long battery life.",
    },
    {
      id: 4,
      title: "PC",
      image: "pc.jpg",
      description: "Powerful desktop computer.",
    },
  ];

  const item = items.find((i) => i.id === Number(id));

  if (!item) return <h2>Item not found</h2>;

  return (
    <div style={{ padding: "20px", textAlign: "center", position: "relative" }}>
      
       <h2 style={{ marginTop: "40px" }}>{item.title}</h2>

      <img
        src={item.image}
        alt={item.title}
        style={{
          width: "400px",
          borderRadius: "10px",
          marginTop: "20px",
        }}
      />
      <p style={{ marginTop: "15px", fontSize: "18px" }}>{item.description}</p>
    {/* Close Icon */}
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          fontSize: "26px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          
        }}
      >
        ×
      </button>

    </div>
  );
}
