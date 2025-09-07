import { useParams, useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

const StudentDashboard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const isAdmin = user?.role === "admin";

  const { data: student, loading, error } = useFetch(
    `${import.meta.env.VITE_BACKEND_URL}/students/${id}`
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    enrollmentDate: "",
  });

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.user?.name || "",
        email: student.user?.email || "",
        course: student.course || "",
        enrollmentDate: student.enrollmentDate || "",
      });
    }
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");
      const { name, email, course } = formData;
      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/students/${id}`,
        { name, email, course },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );
      alert("Student updated successfully");
    } catch (err) {
      alert("Update failed");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this student?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/students/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );
      alert("Student deleted");
      navigate("/admin");
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!student) return null;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-center text-xl font-semibold mb-4">Student Profile</h2>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        {[
          { label: "Name", name: "name" },
          { label: "Email", name: "email" },
          { label: "Course", name: "course", readOnly: !isAdmin },
          {
            label: "Enrollment Date",
            name: "enrollmentDate",
            readOnly: true,
            value: new Date(formData.enrollmentDate).toLocaleDateString(),
          },
        ].map(({ label, name, readOnly, value }) => (
          <div key={name}>
            <label className="block font-medium">{label}</label>
            <input
              type="text"
              name={name}
              value={value ?? formData[name]}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 mt-1"
              readOnly={readOnly}
            />
          </div>
        ))}

          <div className="flex gap-4 mt-4">
            <button
              type="button"
              onClick={handleUpdate}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Update
            </button>
            { isAdmin && 
            <button
              type="button"
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Delete
            </button>
            }
          </div>
      </form>
    </div>
  );
};

export default StudentDashboard;
