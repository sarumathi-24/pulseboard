import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";
import {
  BrowserRouter, Routes, Route, Link, useNavigate, Navigate
} from "react-router-dom";

const API_URL = "http://localhost:5000";

function HomePage() {
  const token = localStorage.getItem("token");

  return (
    <main>
      <h1>Saved Listings</h1>
      <p>This is a public page.</p>
        {token ? (
        <Link to="/dashboard">Dashboard</Link>
      ) : (
        <Link to="/login">Login</Link>
      )}
      
    </main>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setError("");

    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error || "Login failed");
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    navigate("/dashboard");
  }
  return (
    <main>
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button type="submit">Login</button>
      </form>

      {error && <p>{error}</p>}
    </main>
  );
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


function App() {

  const [students, setStudents] = React.useState([]);
  const [formData, setFormData] = React.useState({ name: "", email: "", dept:"" });
  const [editingId, setEditingId] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState(null);
  const [error, setError] = React.useState("");
  const [message, setMessage] = React.useState("");
  const navigate = useNavigate();
  const [savedListings, setSavedListings] = React.useState([]);
  const [listingForm, setListingForm] = React.useState({
  title: "",
  location: ""
});
  const [currentUser] = React.useState(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      return null;
    }

    try {
      return JSON.parse(savedUser);
    } catch {
      return null;
    }
  });

function handleLogout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  navigate("/login");
}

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
  React.useEffect(() => {
  fetchSavedListings();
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
  async function createSavedListing(event) {
  event.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/saved-listings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(listingForm)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Could not save listing");
    }

    setListingForm({ title: "", location: "" });
    fetchSavedListings();
  } catch (error) {
    setError(error.message);
  }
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
  async function fetchSavedListings() {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/saved-listings`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Could not load saved listings");
    }

    setSavedListings(data);
  } catch (error) {
    setError(error.message);
  }
}
async function deleteSavedListing(id) {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/saved-listings/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Could not remove listing");
    }

    fetchSavedListings();
  } catch (error) {
    setError(error.message);
  }
}

  return (
    <main className="page">
      <section className="panel">
        <div className="header">
          <div>
            <p className="eyebrow">Week 7 Day 35</p>
            <h1>Private Dashboard</h1>
            {currentUser && (
              <p className="muted">
                Logged in as {currentUser.name} ({currentUser.email})
              </p>
            )}
          </div>
          <div className="actions">
            <span className="count">{savedListings.length} saved listings</span>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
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
        <section>
          <h2>My Saved Listings</h2>

  <form onSubmit={createSavedListing}>
    <input
      placeholder="Listing title"
      value={listingForm.title}
      onChange={(event) =>
        setListingForm({
          ...listingForm,
          title: event.target.value
        })
      }
    />

    <input
      placeholder="Location"
      value={listingForm.location}
      onChange={(event) =>
        setListingForm({
          ...listingForm,
          location: event.target.value
        })
      }
    />

    <button type="submit">Save Listing</button>
  </form>

        {savedListings.length === 0 && <p>No saved listings.</p>}

      {savedListings.map((listing) => (
    <article key={listing.id}>
      <h3>{listing.title}</h3>
      <p>{listing.location}</p>
      <button
      type="button"
       onClick={() => deleteSavedListing(listing.id)}
       >
       Remove
        </button>
       </article>
      ))}
     </section>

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

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element=
     
      {
         <ProtectedRoute>
          <App/>
         </ProtectedRoute>
      } />
    </Routes>
  </BrowserRouter>
);
