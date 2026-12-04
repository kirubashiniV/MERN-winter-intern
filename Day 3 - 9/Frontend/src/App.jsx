import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const studentsApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/students"
});

function getErrorMessage(error) {
  return error.response?.data?.message || "Could not connect to the server. Check that the backend is running.";
}

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", email: "" });
  const [editingStudent, setEditingStudent] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const imageInput = useRef(null);

  useEffect(() => {
    studentsApi
      .get("/")
      .then((response) => setStudents(response.data))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview(editingStudent?.image || "");
      return;
    }

    const imageUrl = URL.createObjectURL(imageFile);
    setImagePreview(imageUrl);
    return () => URL.revokeObjectURL(imageUrl);
  }, [imageFile, editingStudent]);

  function resetForm() {
    setForm({ name: "", age: "", email: "" });
    setEditingStudent(null);
    setImageFile(null);
    setImagePreview("");
    if (imageInput.current) imageInput.current.value = "";
  }

  function startEditing(student) {
    setEditingStudent(student);
    setForm({ name: student.name, age: String(student.age), email: student.email });
    setImageFile(null);
    setError("");
    setNotice("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    const studentData = new FormData();
    studentData.append("name", form.name);
    studentData.append("age", form.age);
    studentData.append("email", form.email);
    if (imageFile) studentData.append("image", imageFile);

    try {
      if (editingStudent) {
        const response = await studentsApi.put(`/${editingStudent.id}`, studentData);
        setStudents((currentStudents) =>
          currentStudents.map((student) =>
            student.id === editingStudent.id ? response.data : student
          )
        );
        setNotice("Student details updated.");
      } else {
        const response = await studentsApi.post("/", studentData);
        setStudents((currentStudents) => [...currentStudents, response.data]);
        setNotice("Student added.");
      }

      resetForm();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  async function deleteStudent(student) {
    if (!window.confirm(`Delete ${student.name}?`)) return;

    setError("");
    setNotice("");
    try {
      await studentsApi.delete(`/${student.id}`);
      setStudents((currentStudents) =>
        currentStudents.filter((item) => item.id !== student.id)
      );
      if (editingStudent?.id === student.id) resetForm();
      setNotice("Student deleted.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  return (
    <main className="page">
      <h1>Student Management</h1>

      {(error || notice) && (
        <div className={error ? "message message-error" : "message message-success"} role="status">
          {error || notice}
        </div>
      )}

      <section className="content-grid">
        <form className="panel student-form" onSubmit={handleSubmit}>
          <h2>{editingStudent ? "Edit student" : "Add student"}</h2>

          <label htmlFor="student-name">Full name</label>
          <input
            id="student-name"
            type="text"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />

          <label htmlFor="student-age">Age</label>
          <input
            id="student-age"
            type="number"
            min="0"
            step="1"
            value={form.age}
            onChange={(event) => setForm({ ...form, age: event.target.value })}
            required
          />

          <label htmlFor="student-email">Email address</label>
          <input
            id="student-email"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />

          <label htmlFor="student-image">Profile image (optional)</label>
          <input
            ref={imageInput}
            id="student-image"
            type="file"
            accept="image/*"
            onChange={(event) => setImageFile(event.target.files?.[0] || null)}
          />
          {imagePreview && (
            <img className="image-preview" src={imagePreview} alt="Student profile preview" />
          )}

          <button className="primary-button" type="submit">
            {editingStudent ? "Save changes" : "Add student"}
          </button>
          {editingStudent && (
            <button className="text-button" type="button" onClick={resetForm}>
              Cancel editing
            </button>
          )}
        </form>

        <section className="students-section" aria-labelledby="student-list-heading">
          <h2 id="student-list-heading">Students ({students.length})</h2>

          {loading ? (
            <p>Loading students...</p>
          ) : students.length === 0 ? (
            <p>No students yet. Add one using the form.</p>
          ) : (
            <div className="student-list">
              {students.map((student) => (
                <article className="student-card" key={student.id}>
                  {student.image ? (
                    <img className="student-avatar" src={student.image} alt={`${student.name}'s profile`} />
                  ) : (
                    <div className="student-avatar avatar-fallback" aria-hidden="true">No image</div>
                  )}
                  <div className="student-info">
                    <h3>{student.name}</h3>
                    <p>{student.email}</p>
                    <p>Age: {student.age}</p>
                  </div>
                  <div className="card-actions">
                    <button type="button" onClick={() => startEditing(student)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => deleteStudent(student)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;