import React from "react";
import { FaHome, FaChartBar, FaRobot, FaUserShield } from "react-icons/fa";

function Sidebar({ setPage }) {

  const role = localStorage.getItem("role");

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>AI Mentor</h2>

      <button style={styles.btn} onClick={() => setPage("dashboard")}>
        <FaHome /> Dashboard
      </button>

      <button style={styles.btn} onClick={() => setPage("assessment")}>
        <FaChartBar /> Assessment
      </button>

      <button style={styles.btn} onClick={() => setPage("chat")}>
        <FaRobot /> AI Chat
      </button>

      {role === "ADMIN" && (
        <button style={styles.btn} onClick={() => setPage("admin")}>
          <FaUserShield /> Admin
        </button>
      )}
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    minHeight: "100vh",
    background: "linear-gradient(180deg, #1e1e2f, #2c2c54)",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column"
  },
  logo: {
    marginBottom: "30px"
  },
  btn: {
    background: "transparent",
    color: "white",
    border: "none",
    padding: "12px",
    textAlign: "left",
    cursor: "pointer",
    marginBottom: "10px"
  }
};

export default Sidebar;