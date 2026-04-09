import React, { useState } from "react";

function Admin() {
  const [q, setQ] = useState("");

  const add = async () => {
    await fetch("http://localhost:8081/admin/add-question", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q })
    });
    alert("Added");
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <input onChange={(e) => setQ(e.target.value)} />
      <button onClick={add}>Add Question</button>
    </div>
  );
}

export default Admin;