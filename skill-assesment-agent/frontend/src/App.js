import React, { useState } from "react";
import axios from "axios";

function App() {
  const [jd, setJd] = useState("");
  const [resume, setResume] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    const response = await axios.post("http://localhost:8003/analyze", {
  job_description: jd,
  resume: resume
});
    

    setResult(response.data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>AI Skill Assessment Agent</h1>

      <textarea
        placeholder="Paste Job Description"
        value={jd}
        onChange={(e) => setJd(e.target.value)}
        rows={6}
        cols={60}
      />

      <br /><br />

      <textarea
        placeholder="Paste Resume"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
        rows={6}
        cols={60}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Analyze
      </button>

      {result && (
        <div>
          <h2>Result</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;