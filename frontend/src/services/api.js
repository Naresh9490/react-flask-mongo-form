import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

// ✅ Send form data to Flask backend
export const submitForm = async (formData) => {
  const response = await axios.post(`${API_URL}/submit`, formData);
  return response.data;
};

// ✅ Get all saved records from Flask backend
export const getData = async () => {
  const response = await axios.get(`${API_URL}/data`);
  return response.data;
};

// ✅ Delete record by ID
export const deleteRecord = async (id) => {
  const response = await axios.delete(`http://127.0.0.1:5000/delete/${id}`);
  return response.data;
};
