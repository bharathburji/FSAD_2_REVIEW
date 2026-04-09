import React from "react";

function Roadmap({ result }) {

  if (!result) return <h3>No Roadmap Yet</h3>;

  return (
    <div>
      <h2>🚀 Career: {result.career}</h2>

      <pre style={{ textAlign: "left" }}>
        {result.roadmap}
      </pre>
    </div>
  );
}

export default Roadmap;