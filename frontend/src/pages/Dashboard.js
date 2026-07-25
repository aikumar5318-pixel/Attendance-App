import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4">Welcome, {user.name}!</h2>
        <p className="text-gray-600 mb-4">Email: {user.email}</p>
        <p className="text-gray-600 mb-4">Role: <span className="font-bold capitalize">{user.role}</span></p>

        {user.role === 'teacher' && (
          <div>
            <h3 className="text-xl font-bold mt-6 mb-4">Teacher Options</h3>
            <ul className="list-disc pl-6">
              <li>Mark Attendance</li>
              <li>View Reports</li>
              <li>Manage Classes</li>
              <li>Student Management</li>
            </ul>
          </div>
        )}

        {user.role === 'student' && (
          <div>
            <h3 className="text-xl font-bold mt-6 mb-4">Student Options</h3>
            <ul className="list-disc pl-6">
              <li>View Attendance</li>
              <li>Download Reports</li>
              <li>Check Statistics</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
