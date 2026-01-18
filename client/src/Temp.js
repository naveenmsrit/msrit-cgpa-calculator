import { useState } from "react";
import axios from "axios";
import "./App.css";
import msritLogo from "./msrit-logo.png";

function App() {
  const [subjects, setSubjects] = useState([
    { name: "", marks: "", credits: "" }
  ]);

  const [result, setResult] = useState(null);

  const updateSubject = (i, field, value) => {
    const copy = [...subjects];
    copy[i][field] = value;
    setSubjects(copy);
  };

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { name: "", marks: "", credits: "" }
    ]);
  };

  const calculate = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/gpa/msrit",
      { subjects }
    );
    setResult(res.data);
  };

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <img src={msritLogo} alt="MSRIT Logo" />
          <h1>MSRIT CGPA Calculator</h1>
        </div>

        <table>
          <thead>
            <tr>
              <th>Subject Name</th>
              <th>Marks (out of 100)</th>
              <th>Credits</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s, i) => (
              <tr key={i}>
                <td>
                  <input
                    placeholder="Subject name"
                    value={s.name}
                    onChange={e =>
                      updateSubject(i, "name", e.target.value)
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="Marks"
                    value={s.marks}
                    onChange={e =>
                      updateSubject(i, "marks", e.target.value)
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="Credits"
                    value={s.credits}
                    onChange={e =>
                      updateSubject(i, "credits", e.target.value)
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button className="add-btn" onClick={addSubject}>
          + Add Subject
        </button>

        <button className="calc-btn" onClick={calculate}>
          Calculate CGPA
        </button>

        {result && (
          <div className="results">
            <div className="result-box">
              <h3>CGPA</h3>
              <p>{result.cgpa}</p>
            </div>
            <div className="result-box">
              <h3>Percentage</h3>
              <p>{result.percentage}%</p>
            </div>
            <div className="result-box">
              <h3>Total Credits</h3>
              <p>{result.totalCredits}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
