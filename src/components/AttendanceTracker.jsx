import { db } from "../firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";

function AttendanceTracker() {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");

  const addSubject = () => {
    if (newSubject.trim() === "") return;

    setSubjects([
      ...subjects,
      { name: newSubject, present: 0, total: 0 }
    ]);

    setNewSubject("");
  };

  const markAttendance = (index, isPresent) => {
    const updated = [...subjects];
    updated[index].total += 1;
    if (isPresent) updated[index].present += 1;
    setSubjects(updated);
  };

  const percentage = (sub) => {
    if (sub.total === 0) return 0;
    return ((sub.present / sub.total) * 100).toFixed(1);
  };

  return (
    <div style={{ padding: "20px", color: "white", background: "#111", minHeight: "100vh" }}>
      
      <h1>ClassMate Attendance</h1>

      <input
        value={newSubject}
        onChange={(e) => setNewSubject(e.target.value)}
        placeholder="Enter subject"
      />
      <button onClick={addSubject}>Add Subject</button>

      {subjects.map((sub, index) => (
        <div key={index} style={{ marginTop: "20px" }}>
          <h2>{sub.name}</h2>
          <p>{sub.present}/{sub.total}</p>
          <p>{percentage(sub)}%</p>

          <button onClick={() => markAttendance(index, true)}>
            Present
          </button>
          <button onClick={() => markAttendance(index, false)}>
            Absent
          </button>
        </div>
      ))}
    </div>
  );
}

export default AttendanceTracker;