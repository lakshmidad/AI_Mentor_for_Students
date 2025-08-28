import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold text-gray-800">Welcome to AI Mentor</h1>
      <p className="text-lg text-gray-600 mt-4">
        Your personal study guide, tips, and mentorship – anytime, anywhere.
      </p>
      <Link to="/dashboard">
        <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Get Started
        </button>
      </Link>
    </div>
  );
}

export default Home;
