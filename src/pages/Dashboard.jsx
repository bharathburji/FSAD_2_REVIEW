import React, { useState, useEffect } from "react";
import Sidebar from "../layout/Sidebar.jsx";
import Navbar from "../layout/Navbar.jsx";
import ChatBox from "../components/ChatBox.jsx";
import Assessment from "../components/Assessment.jsx";
import { motion } from "framer-motion";
import History from "./History.jsx";
import Admin from "../components/Admin.jsx";
import SkillChart from "../components/SkillChart.jsx";

function Dashboard() {

  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(false);
  const [userData, setUserData] = useState(null);

  // 🔥 STEP-4 FIX: function to fetch data
  const fetchDashboard = () => {
    const studentId = localStorage.getItem("studentId");

    if (!studentId) {
      console.error("No studentId found");
      return;
    }

    fetch(`http://localhost:8084/student/dashboard/${studentId}`)
      .then(res => res.json())
      .then(data => {
        console.log("Dashboard Data:", data); // 🔍 debug
        setUserData(data);
      })
      .catch(err => console.error(err));
  };

  // 🔥 run on load
  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      <Sidebar setPage={setPage} />

      <div
        style={{
          flex: 1,
          background: dark
            ? "#121212"
            : "linear-gradient(135deg, #667eea, #764ba2)"
        }}
      >
        <Navbar dark={dark} setDark={setDark} />

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <div style={styles.grid}>

            {!userData ? (
              <h2 style={{ color: dark ? "white" : "black" }}>Loading...</h2>
            ) : (
              <>
                <motion.div style={cardStyle(dark)}>
                  <h2>👤 Profile</h2>
                  <p><b>Name:</b> {userData.name}</p>
                  <p><b>Email:</b> {userData.email}</p>
                  <p><b>Education:</b> {userData.education}</p>
                </motion.div>

                <motion.div style={cardStyle(dark)}>
                  <h2>🤖 AI Review</h2>
                  <p>{userData.review}</p>
                </motion.div>

                <motion.div style={cardStyle(dark)}>
                  <h2>📊 Assessments</h2>
                  {userData.assessments?.length > 0 ? (
                    userData.assessments.map((a, i) => (
                      <div key={i} style={styles.item}>
                        <p><b>Q:</b> {a.question}</p>
                        <p><b>Answer:</b> {a.answer}</p>
                      </div>
                    ))
                  ) : (
                    <p>No assessments yet</p>
                  )}
                </motion.div>

                <motion.div style={cardStyle(dark)}>
                  <h2>🚀 Career Suggestions</h2>
                  {userData.careers?.length > 0 ? (
                    userData.careers.map((c, i) => (
                      <div key={i} style={styles.careerCard}>
                        <h3>{c.career}</h3>
                        <p>Analytical: {c.analytical}</p>
                        <p>Biological: {c.biological}</p>
                        <p>Creative: {c.creative}</p>
                      </div>
                    ))
                  ) : (
                    <p>No suggestions yet</p>
                  )}
                </motion.div>

                <motion.div style={cardStyle(dark)}>
                  <h2>📈 Skill Analytics</h2>
                  <SkillChart careers={userData.careers} />
                </motion.div>
              </>
            )}

          </div>
        )}


<motion.div style={cardStyle(dark)}>
  <h2>🛣 Career Roadmap</h2>

  {!userData ? (
    <p>Loading...</p>
  ) : userData.roadmap ? (
    userData.roadmap.split("\n").map((step, i) => (
      <p key={i}>👉 {step}</p>
    ))
  ) : (
    <p>No roadmap available</p>
  )}
</motion.div>

        {/* 🔥 Assessment */}
        {page === "assessment" && (
          <motion.div style={cardStyle(dark)}>
            {!userData ? (
              <p>Loading...</p>
            ) : (
              <Assessment
                education={userData.education}
                setResult={(res) => {
                  console.log("New Result:", res);
                  fetchDashboard(); // 🔥 AUTO REFRESH after submit
                }}
              />
            )}
          </motion.div>
        )}

        {page === "chat" && (
          <motion.div style={cardStyle(dark)}>
            <ChatBox />
          </motion.div>
        )}

        {page === "admin" && (
          <motion.div style={cardStyle(dark)}>
            <Admin />
          </motion.div>
        )}

        {page === "history" && (
          <motion.div style={cardStyle(dark)}>
            <History />
          </motion.div>
        )}

      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
    padding: "20px"
  },
  item: {
    padding: "10px",
    borderBottom: "1px solid #ccc"
  },
  careerCard: {
    background: "#f5f5f5",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "10px"
  }
};

const cardStyle = (dark) => ({
  background: dark ? "#1e1e1e" : "white",
  color: dark ? "white" : "black",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
  margin: "20px"
});



export default Dashboard;