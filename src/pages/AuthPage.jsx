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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          password: data.password
        })
      });

      const token = await res.text();

      if (token && token !== "Invalid credentials") {
        localStorage.setItem("token", token);
        setIsLoggedIn(true);
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      alert("Error connecting backend");
    }
  };

  // 📝 REGISTER
  const register = async () => {
    try {
      await fetch("http://localhost:8084/student/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      alert("Registered Successfully! Now Login");
      setIsLogin(true);
    } catch (err) {
      alert("Error");
    }
  };

  return (
    <div style={styles.container}>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.card}
      >
        <h1 style={{ textAlign: "center" }}>AI Career Mentor</h1>

        <div style={styles.toggle}>
          <button
            style={isLogin ? styles.activeBtn : styles.btn}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            style={!isLogin ? styles.activeBtn : styles.btn}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        {/* REGISTER */}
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
              placeholder="Education"
              onChange={handleChange}
              style={styles.input}
            />
          </>
        )}

        {/* COMMON */}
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
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    color: "white"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none",
    outline: "none"
  },
  submit: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#00c6ff",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },
  toggle: {
    display: "flex",
    marginBottom: "20px"
  },
  btn: {
    flex: 1,
    padding: "10px",
    border: "none",
    background: "#ccc",
    cursor: "pointer"
  },
  activeBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    background: "#00c6ff",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  }
};

export default Auth;