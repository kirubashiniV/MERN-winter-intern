import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/users";

function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadUsers() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Could not load users. Check that the backend is running.");
      }

      const data = await response.json();
      setUsers(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: formData.name, 
          age: Number(formData.age) 
        }),
      });

      if (!response.ok) {
        throw new Error("Could not create the user. Please try again.");
      }

      // 1. Get the newly created user data from the backend response
      const newUser = await response.json();

      // 2. Instantly print them on the screen by adding them to state
      setUsers((prevUsers) => [newUser, ...prevUsers]);

      // 3. Clear the form
      setFormData({ name: "", age: "" });

      // 4. (Optional) Re-sync with the database just to be safe
      await loadUsers();
      
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(userId) {
    setError("");

    try {
      const response = await fetch(`${API_URL}/${userId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not delete the user. Please try again.");
      }

      setUsers(users.filter((user) => (user.id || user._id) !== userId));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <main className="page">
      <section className="user-card">
        <p className="eyebrow">USER MANAGEMENT</p>
        <h1>Students</h1>
        <p className="intro">Add a student and manage your user list.</p>

        <form onSubmit={handleSubmit} className="user-form">
          <h2>Add new user</h2>

          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            min="1"
            placeholder="Enter age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Creating..." : "Create user"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        <section className="users-section">
          <div className="list-heading">
            <h2>All users</h2>
            <span>{users.length}</span>
          </div>

          {loading ? (
            <p className="empty-message">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="empty-message">No users yet. Add the first student above.</p>
          ) : (
            <ul className="user-list">
              {users.map((user) => {
                const userId = user.id || user._id;

                return (
                  <li className="user-item" key={userId}>
                    <div className="user-details">
                      <strong>{user.name}</strong>
                      <small>Age {user.age}</small>
                    </div>
                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => handleDelete(userId)}
                      aria-label={`Delete ${user.name}`}
                    >
                      Delete
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;