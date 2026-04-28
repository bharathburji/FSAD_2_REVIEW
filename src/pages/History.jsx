import React, { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8084";

function History() {

  const [data, setData] = useState([]);

  useEffect(() => {
    const studentId = localStorage.getItem("studentId");

    fetch(`${API_URL}/ai/history/${studentId}`)
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div>
      <h2>📊 Previous Results</h2>

      {data.map((item, index) => (
        <div key={index} style={{
          background: "#fff",
          margin: "10px",
          padding: "10px",
          borderRadius: "10px"
        }}>
          <p>Career: {item.career}</p>
          <p>Analytical: {item.analytical}</p>
          <p>Biological: {item.biological}</p>
          <p>Creative: {item.creative}</p>
        </div>
      ))}
    </div>
  );
}

export default History;