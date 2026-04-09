import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);

function SkillChart({ careers }) {

  if (!careers || careers.length === 0) {
    return <p>No data for graph</p>;
  }

  const latest = careers[careers.length - 1];

  const data = {
    labels: ["Analytical", "Biological", "Creative"],
    datasets: [
      {
        label: "Skills",
        data: [
          latest.analytical,
          latest.biological,
          latest.creative
        ]
      }
    ]
  };

  return <Bar data={data} />;
}

export default SkillChart;