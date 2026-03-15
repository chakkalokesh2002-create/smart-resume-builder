import React, { useState } from "react";
import jsPDF from "jspdf";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [skills, setSkills] = useState("");
  const [showResume, setShowResume] = useState(false);

  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.text("Smart Resume", 20, 20);
    doc.text("Name: " + name, 20, 40);
    doc.text("Email: " + email, 20, 60);
    doc.text("Skills: " + skills, 20, 80);

    doc.save("resume.pdf");
  };

  return (

    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>

      <h1>Smart Resume Builder</h1>

      <input
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Enter your skills"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />

      <br /><br />

      <button onClick={() => setShowResume(true)}>
        Generate Resume
      </button>

      {showResume && (

        <div style={{ marginTop: "40px" }}>

          <h2>Your Resume</h2>

          <p><b>Name:</b> {name}</p>
          <p><b>Email:</b> {email}</p>
          <p><b>Skills:</b> {skills}</p>

          <br />

          <button onClick={downloadPDF}>
            Download PDF
          </button>

          <br /><br />

          <h3>AI Suggestions</h3>

          <ul style={{ listStyle: "none" }}>
            <li>• Add measurable achievements to your resume.</li>
            <li>• Include certifications related to your skills.</li>
            <li>• Use action verbs like "developed", "implemented".</li>
            <li>• Add project experience to strengthen your profile.</li>
          </ul>

        </div>

      )}

    </div>

  );
}

export default App;