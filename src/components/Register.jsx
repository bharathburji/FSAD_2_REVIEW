import React, { useState } from "react";

function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    educationLevel: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const register = async () => {
    const res = await fetch("http://localhost:8081/student/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();
    alert("Registered: " + result.name);
  };

  return (
    <div>
      <h2>Register</h2>
      <input name="name" placeholder="Name" onChange={handleChange} /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input name="password" placeholder="Password" onChange={handleChange} /><br />
      <input name="educationLevel" placeholder="Education" onChange={handleChange} /><br />
      <button onClick={register}>Register</button>
    </div>
  );
}

export default Register;