import { useEffect, useState } from "react";
import AttendanceForm from "./components/AttendanceForm.jsx";
import AttendanceTable from "./components/AttendanceTable.jsx";

const API_BASE = "http://localhost:5000/api/attendance";

export default function App() {
  const [records, setRecords] = useState([]);
  const [editingRecord, setEditingRecord] = useState(null);
  const [loadError, setLoadError] = useState("");

  const loadRecords = async () => {
    try {
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error("Failed to load records");
      const data = await res.json();
      setRecords(data);
      setLoadError("");
    } catch (err) {
      setLoadError(err.message);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleSubmit = async (form) => {
    if (editingRecord) {
      const res = await fetch(`${API_BASE}/${editingRecord._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Could not save changes");
      setEditingRecord(null);
    } else {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Could not add entry");
    }
    await loadRecords();
  };

  const handleDelete = async (id) => {
    await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    if (editingRecord && editingRecord._id === id) setEditingRecord(null);
    await loadRecords();
  };

  // Step 8: Present / Absent counts derived from loaded records
  const presentCount = records.filter((r) => r.status === "Present").length;
  const absentCount = records.filter((r) => r.status === "Absent").length;

  return (
    <div className="app-shell">
      <div className="spine">
        <span className="spine-title">Attendance Register</span>
      </div>

      <div className="page">
        <div className="page-header">
          <div>
            <h1 className="page-title">Attendance Register</h1>
            <div className="page-subtitle">Class roll &amp; daily status</div>
          </div>
          <div className="stamp-row">
            <div className="stamp present">
              <span className="count-num">{presentCount}</span>Present
            </div>
            <div className="stamp absent">
              <span className="count-num">{absentCount}</span>Absent
            </div>
          </div>
        </div>

        {loadError && (
          <div className="status-banner error">
            {loadError} — is the backend server running on http://localhost:5000?
          </div>
        )}

        <AttendanceForm
          onSubmit={handleSubmit}
          editingRecord={editingRecord}
          onCancelEdit={() => setEditingRecord(null)}
        />

        <AttendanceTable records={records} onEdit={setEditingRecord} onDelete={handleDelete} />
      </div>
    </div>
  );
}
