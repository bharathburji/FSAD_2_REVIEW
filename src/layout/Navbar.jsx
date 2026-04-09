import React from "react";

function Navbar() {

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };
const toggleTheme = () => {
  document.body.classList.toggle("dark");
};
  return (
    <div style={styles.nav}>
      <h3>AI Career Dashboard</h3>
      <button onClick={logout} style={styles.logout}>Logout</button>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },
  logout: {
    background: "#ff4d4d",
    color: "white",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer"
  }
};

export default Navbar;