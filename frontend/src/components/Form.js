import React, { useState, useEffect } from "react";
import { submitForm, getData, deleteRecord } from "../services/api";

const Form = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await getData();
      setRecords(data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await submitForm(formData);
      setMessage(res.message || "Saved successfully!");
      fetchData();
    } catch (err) {
      console.error("❌ Submit Error:", err);
      setMessage("Error submitting form!");
    }
  };

  // ✅ Delete function
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        const res = await deleteRecord(id);
        setMessage(res.message || "Deleted successfully!");
        fetchData();
      } catch (err) {
        console.error("❌ Delete Error:", err);
        setMessage("Error deleting record!");
      }
    }
  };

  return (
    <div style={{ margin: "30px auto", width: "450px", textAlign: "center" }}>
      <h2>React + Flask + MongoDB Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ width: "100%", margin: "5px", padding: "8px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ width: "100%", margin: "5px", padding: "8px" }}
        />
        <textarea
          name="message"
          placeholder="Enter message"
          value={formData.message}
          onChange={handleChange}
          required
          style={{ width: "100%", margin: "5px", padding: "8px" }}
        />
        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>

      {message && <p>{message}</p>}

      <h3>Saved Records</h3>
      <ul style={{ textAlign: "left", listStyle: "none", padding: 0 }}>
        {records.map((rec) => (
          <li
            key={rec._id}
            style={{
              background: "#f9f9f9",
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            <strong>{rec.name}</strong> ({rec.email}) — {rec.message}
            <button
              onClick={() => handleDelete(rec._id)}
              style={{
                float: "right",
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              🗑 Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Form;
