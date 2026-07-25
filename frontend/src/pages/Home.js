import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Attendance App</h1>
        <p className="text-xl text-gray-600 mb-8">
          A comprehensive attendance management system for teachers and students
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link to="/login" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
            Login
          </Link>
          <Link to="/register" className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700">
            Register
          </Link>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 border rounded-lg">
            <h3 className="text-xl font-bold mb-2">For Teachers</h3>
            <p className="text-gray-600">Mark attendance, view reports, and manage classes easily</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="text-xl font-bold mb-2">For Students</h3>
            <p className="text-gray-600">Check your attendance records and download reports</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="text-xl font-bold mb-2">Real-time Sync</h3>
            <p className="text-gray-600">Live updates across all devices instantly</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
