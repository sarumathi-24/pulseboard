import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

const API_URL = "http://localhost:5000";

function App() {
  const [students, setStudents] = React.useState([]);
  const [formData, setFormData] = React.useState({ name: "", email: "", dept:"" });
  const [editingId, setEditingId] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState(null);
  const [error, setError] = React.useState("");
  const [message, setMessage] = React.useState("");

  async function fetchStudents() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/students`);

      if (!response.ok) {
        throw new Error("Could not load students");
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    fetchStudents();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    const cleanedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      dept: formData.dept.trim()
    };

    if (!cleanedData.name || !cleanedData.email|| !cleanedData.dept) {
      setError("Name, email and dept are required");
      return;
    }

    try {
      setSaving(true);
      const isEditing = editingId !== null;
      const url = isEditing
        ? `${API_URL}/students/${editingId}`
        : `${API_URL}/students`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(cleanedData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save student");
      }

      setMessage(isEditing ? `Updated ${data.name}` : `Saved ${data.name}`);
      setFormData({ name: "", email: "",dept:"" });
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startEdit(student) {
    setEditingId(student.id);
    setFormData({ name: student.name, email: student.email, dept: student.dept });
    setError("");
    setMessage("");
  }

  function cancelEdit() {
    setEditingId(null);
    setFormData({ name: "", email: "", dept:"" });
    setError("");
    setMessage("");
  }

  async function deleteStudent(student) {
    const confirmed = window.confirm(`Delete ${student.name}?`);

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setMessage("");
      setDeletingId(student.id);

      const response = await fetch(`${API_URL}/students/${student.id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not delete student");
      }

      setMessage(`Deleted ${student.name}`);
      fetchStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="page">
      <section className="panel">
        <div className="header">
          <div>
            <p className="eyebrow">Week 6 Day 30</p>
            <h1>Student Details</h1>
          </div>
          <span className="count">{students.length} records</span>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ravi Kumar"
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ravi@example.com"
            />
          </label>
          <label>
            dept
            <input
            name="dept"
            type="dept"
            value={formData.dept}
            onChange={handleChange}
            placeholder=""
            />
          </label>

          <button type="submit" disabled={saving}>
            {saving
              ? "Saving..."
              : editingId === null
                ? "Save Student"
                : "Update Student"}
          </button>
          {editingId !== null && (
            <button
              className="secondary"
              type="button"
              onClick={cancelEdit}
              disabled={saving}
            >
              Cancel
            </button>
          )}
        </form>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <div className="list">
          {loading && <p className="muted">Loading students...</p>}

          {!loading && students.length === 0 && (
            <p className="empty">No students yet. Add the first student above.</p>
          )}

          {!loading &&
            students.map((student) => (
              <article className="student" key={student.id}>
                <div>
                  <strong>{student.name}</strong>
                  <span>{student.email}</span>
                  <span>{student.dept}</span>
                </div>
                <div className="actions">
                  <button type="button" onClick={() => startEdit(student)}>
                    Edit
                  </button>
                  <button
                    className="danger"
                    type="button"
                    onClick={() => deleteStudent(student)}
                    disabled={deletingId === student.id}
                  >
                    {deletingId === student.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </article>
            ))}
        </div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
