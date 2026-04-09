import React, { useState } from "react";
import { motion } from "framer-motion";

function Auth({ setIsLoggedIn }) {

  const [isLogin, setIsLogin] = useState(true);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    educationLevel: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  // 🔐 LOGIN
  const login = async () => {
    try {
      const res = await fetch("http://localhost:8084/student/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password
        })
      });

      const result = await res.json();

      if (res.status === 200 && result.token) {
        localStorage.setItem("token", result.token);
        localStorage.setItem("studentId", result.studentId);

        setIsLoggedIn(true);
      } else {
        alert("Invalid login");
      }

    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  // 📝 REGISTER
  const register = async () => {
    await fetch("http://localhost:8084/student/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    alert("Registered! Now login");
    setIsLogin(true);
  };

  return (
    <div style={styles.container}>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.card}
      >

        <h1 style={{ marginBottom: "20px" }}>AI Career Mentor</h1>

        {/* Toggle */}
        <div style={styles.toggle}>
          <button
            style={isLogin ? styles.active : styles.btn}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            style={!isLogin ? styles.active : styles.btn}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        {/* Register Fields */}
        {!isLogin && (
          <>
            <input
              name="name"
              placeholder="Name"
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="educationLevel"
              placeholder="Education Level"
              onChange={handleChange}
              style={styles.input}
            />
          </>
        )}

        {/* Common Fields */}
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          style={styles.input}
        />

        <button
          onClick={isLogin ? login : register}
          style={styles.submit}
        >
          {isLogin ? "Login" : "Register"}
        </button>

      </motion.div>

    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  card: {
    width: "350px",
    padding: "30px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    color: "white",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none",
    outline: "none"
  },
  submit: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#00c6ff",
    color: "white",
    cursor: "pointer",
    marginTop: "10px"
  },
  toggle: {
    display: "flex",
    marginBottom: "20px"
  },
  btn: {
    flex: 1,
    padding: "10px",
    background: "#ccc",
    border: "none",
    cursor: "pointer"
  },
  active: {
    flex: 1,
    padding: "10px",
    background: "#00c6ff",
    border: "none",
    color: "white"
  }
};

export default Auth;