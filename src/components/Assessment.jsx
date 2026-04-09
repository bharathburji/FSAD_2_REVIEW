import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);

function Assessment({ setResult }) {

  const [education, setEducation] = useState(""); // 🔥 NEW
  const [answers, setAnswers] = useState({});
  const [chartData, setChartData] = useState(null);

  const handleChange = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  // 🔥 Dynamic Questions Based on Education
  const getQuestions = () => {

    if (!education) return [];

    if (education === "10th") {
      return [
        { id: 1, text: "Mathematics aptitude" },
        { id: 2, text: "Biology interest" },
        { id: 3, text: "Logical reasoning" },
        { id: 4, text: "Creativity" },
        { id: 5, text: "Communication ability" },
        { id: 6, text: "Technology curiosity" }
      ];
    }

    if (education === "intermediate") {
      return [
        { id: 1, text: "Programming interest" },
        { id: 2, text: "Problem solving" },
        { id: 3, text: "Biology knowledge" },
        { id: 4, text: "Entrance exam readiness" },
        { id: 5, text: "Analytical thinking" }
      ];
    }

    if (education === "btech") {
      return [
        { id: 1, text: "DSA knowledge" },
        { id: 2, text: "Frontend skills" },
        { id: 3, text: "Backend development" },
        { id: 4, text: "System design" },
        { id: 5, text: "Interview preparation" }
      ];
    }

    if (education === "mbbs") {
      return [
        { id: 1, text: "Clinical knowledge" },
        { id: 2, text: "Research interest" },
        { id: 3, text: "PG preparation" },
        { id: 4, text: "Patient care" },
        { id: 5, text: "Specialization interest" }
      ];
    }

    return [];
  };

  const questions = getQuestions();

  const submit = async () => {

    const studentId = localStorage.getItem("studentId");
    const token = localStorage.getItem("token");

    if (!studentId) {
      alert("User not logged in");
      return;
    }

    const data = questions.map(q => ({
      studentId: Number(studentId),
      questionId: q.id,
      answer: answers[q.id]
    }));

    try {
      const res = await fetch("http://localhost:8084/ai/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
  responses: data,
  education: education
})
      });

      if (res.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.clear();
        window.location.reload();
        return;
      }

      const resultData = await res.json();

      setResult(resultData);

      setChartData({
        labels: ["Analytical", "Biological", "Creative"],
        datasets: [
          {
            label: "Skill Analysis",
            data: [
              resultData.analytical || 0,
              resultData.biological || 0,
              resultData.creative || 0
            ]
          }
        ]
      });

    } catch (err) {
      console.error(err);
      alert("Error connecting backend");
    }
  };

  return (
    <div>

      <h2>📋 Assessment</h2>

      {/* 🔥 STEP-1: EDUCATION DROPDOWN */}
      <h3>Select Your Education Level</h3>
      <select
        value={education}
        onChange={(e) => {
          setEducation(e.target.value);
          setAnswers({}); // reset answers
        }}
      >
        <option value="">Select</option>
        <option value="10th">10th Standard</option>
        <option value="intermediate">Intermediate</option>
        <option value="btech">B.Tech</option>
        <option value="mbbs">MBBS</option>
      </select>

      <br /><br />

      {/* 🔥 STEP-2: CONDITIONAL QUESTIONS */}
      {education === "" ? (
        <p>Please select education level first</p>
      ) : (
        questions.map((q) => (
          <div key={q.id} style={{ marginBottom: "10px" }}>
            <p>{q.text}</p>

            <select onChange={(e) => handleChange(q.id, e.target.value)}>
              <option value="">Select</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        ))
      )}

      {/* Submit */}
      {questions.length > 0 && (
        <>
          <br />
          <button onClick={submit}>Submit</button>
        </>
      )}

      {/* Chart */}
      {chartData && (
        <div>
          <h3>📊 Skill Analysis</h3>
          <Bar data={chartData} />
        </div>
      )}

    </div>
  );
}

export default Assessment;