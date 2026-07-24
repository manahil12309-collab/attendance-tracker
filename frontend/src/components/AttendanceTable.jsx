export default function AttendanceTable({ records, onEdit, onDelete }) {
  if (!records.length) {
    return <div className="empty-state">No entries yet — add the first one above.</div>;
  }

  return (
    <table className="ledger-table">
      <thead>
        <tr>
          <th>Student</th>
          <th>Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {records.map((r) => (
          <tr key={r._id}>
            <td>{r.studentName}</td>
            <td style={{ fontFamily: "var(--font-mono)" }}>{r.date}</td>
            <td>
              <span className={`status-badge ${r.status}`}>{r.status}</span>
            </td>
            <td>
              <div className="row-actions">
                <button className="icon-btn" onClick={() => onEdit(r)}>
                  Edit
                </button>
                <button className="icon-btn danger" onClick={() => onDelete(r._id)}>
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
