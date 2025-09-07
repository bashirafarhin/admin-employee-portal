import { useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useState } from "react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const pageSize = 5; // can be dynamic if needed

  // Fetch students with page query
  const { data, error, loading } = useFetch(
    `${import.meta.env.VITE_BACKEND_URL}/students?page=${page}&pageSize=${pageSize}`
  );

  const students = data?.students || [];
  const totalPages = data?.totalPages || 1;

  const handleRowClick = (id) => {
    navigate(`/student/${id}`);
  };

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-6">Admin Dashboard</h1>

        {/* Add Student Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => navigate("/admin/add-student")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Student
          </button>
        </div>

        {/* Loader / Error */}
        {loading && <p className="text-center text-gray-600">Loading...</p>}
        {error && <p className="text-center text-red-600">{error}</p>}

        {/* Student Table */}
        {!loading && students.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full border text-center">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border px-4 py-2">#</th>
                    <th className="border px-4 py-2">Name</th>
                    <th className="border px-4 py-2">Email</th>
                    <th className="border px-4 py-2">Course</th>
                    <th className="border px-4 py-2">Enrollment Date</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, idx) => (
                    <tr
                      className="cursor-pointer hover:bg-gray-100 transition"
                      key={student._id}
                      onClick={() => handleRowClick(student._id)}
                    >
                      <td className="border px-4 py-2">
                        {(page - 1) * pageSize + idx + 1}
                      </td>
                      <td className="border px-4 py-2">{student.user?.name}</td>
                      <td className="border px-4 py-2">{student.user?.email}</td>
                      <td className="border px-4 py-2">{student.course || "N/A"}</td>
                      <td className="border px-4 py-2">
                        {new Date(student.enrollmentDate).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={handlePrev}
                disabled={page === 1}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={handleNext}
                disabled={page === totalPages}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          !loading && <p className="text-center text-gray-600">No students found</p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
