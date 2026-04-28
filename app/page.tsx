"use client";

import { useState, useEffect } from "react";

const response = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit...",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae...",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1,
      id: 3,
      title: "ea molestias quasi exercitationem repellat",
      body: "et iusto sed quo iure...",
      image: "https://picsum.photos/500",
    },
  ],
};

export default function Home() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert("Kelipatan 10");
    }
  }, [count]);

  return (
    <div>
      {/* Navbar */}
      <div style={{ backgroundColor: "#bfdbfe", padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: "bold" }}>Ajriya Arkan</span>
        <div style={{ display: "flex", gap: "16px" }}>
          <a href="#">Home</a>
          <a href="#">Profile</a>
          <a href="#">Contact</a>
        </div>
      </div>

      <div style={{ padding: "20px" }}>
        {/* Card Section */}
        <h2>Posts</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
          {response.results.map((item) => (
            <div key={item.id} style={{ border: "1px solid #ccc", padding: "12px" }}>
              <img src={item.image} alt="post" style={{ width: "100%", height: "180px", objectFit: "cover" }} />
              <h3 style={{ fontSize: "14px", marginTop: "8px" }}>{item.title}</h3>
              <p style={{ fontSize: "13px", color: "#555" }}>{item.body}</p>
            </div>
          ))}
        </div>

        {/* Counter */}
        <div style={{ marginTop: "32px" }}>
          <h2>Counter Demo</h2>
          <div style={{ textAlign: "center", marginTop: "12px" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>{count}</div>
            <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
              <button
                onClick={() => setCount(count - 1)}
                style={{ padding: "6px 14px", backgroundColor: "#bfdbfe", border: "1px solid #93c5fd", cursor: "pointer" }}
              >
                -
              </button>
              <button
                onClick={() => setCount(0)}
                style={{ padding: "6px 14px", backgroundColor: "#bfdbfe", border: "1px solid #93c5fd", cursor: "pointer" }}
              >
                Reset
              </button>
              <button
                onClick={() => setCount(count + 1)}
                style={{ padding: "6px 14px", backgroundColor: "#bfdbfe", border: "1px solid #93c5fd", cursor: "pointer" }}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}