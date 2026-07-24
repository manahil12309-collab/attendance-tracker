import { useEffect, useState } from "react";

const emptyForm = { studentName: "", date: "", status: "Present" };

export default function AttendanceForm({ onSubmit, editingRecord, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingRecord) {
      setForm({
        studentName: editingRecord.studentName,
        date: editingRecord.date,
        status: editingRecord.status,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingRecord]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.studentName.trim() || !form.date) {
      setError("Student name and date are required.");
      return;
    }
    try {
      await onSubmit(form);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    }
  };

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="studentName">Student name</label>
        <input
          id="studentName"
          name="studentName"
          type="text"
          placeholder="e.g. Ayesha Khan"
          value={form.studentName}
          onChange={handleChange}
        />
      </div>

      <div className="field">
        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
      </div>

      <div className="field">
        <label htmlFor="status">Status</label>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit" className="btn btn-primary">
          {editingRecord ? "Save changes" : "Add entry"}
        </button>
        {editingRecord && (
          <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>

      {error && <div className="form-error">{error}</div>}
    </form>
  );
}
