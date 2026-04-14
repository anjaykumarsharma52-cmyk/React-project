import React from "react";

function StudentInfo() {

  const students = [
    { name: "Rahul Sharma", branch: "CSE", marks: 85 },
    { name: "Anjali Verma", branch: "ECE", marks: 90 },
    { name: "Amit Singh", branch: "ME", marks: 78 },
    { name: "Priya Gupta", branch: "IT", marks: 92 }
  ];

  const container = {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#89f7fe,#66a6ff)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial"
  };

  const box = {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    width: "500px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  };

  const card = {
    background: "#f5f5f5",
    padding: "15px",
    borderRadius: "10px",
    margin: "10px 0"
  };

  return (
    <div style={container}>
      <div style={box}>

        <h2 style={{ textAlign: "center" }}>🎓 Student Info</h2>

        {/* Using map */}
        {students.map((student, index) => (
          <div key={index} style={card}>
            <h3>{student.name}</h3>
            <p>Branch: {student.branch}</p>
            <p>Marks: {student.marks}</p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default StudentInfo;