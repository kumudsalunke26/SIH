import { Link } from "react-router-dom";
import React from "react";
export default function Navbar() {
  return (
    <nav className="bg-blue-200 shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
            <div className="flex items-center space-x-2">
              {/* <img src={fintrustLogo} alt="FinTrust Logo" className="h-10 w-10" /> */}
              <span className="text-xl font-bold text-red-400">FinTrust</span>
            </div>
    
            <div className="space-x-6">
              <Link to="/" className="hover:text-amber-600">Home</Link>
              <Link to="/dashboard" className="hover:text-amber-600">Dashboard</Link>
              <Link to="/recent-applications" className="hover:text-amber-600">Recent Applications</Link>
              <Link to="/aboutus" className="hover:text-amber-600">About Us</Link>
              <Link to="/contactus" className="hover:text-amber-600">Contact Us</Link>
              {/* <Link to="/login" className="hover:text-blue-500">Login</Link>
              <Link to="/signout" className="hover:text-blue-500">Sign Out</Link> */}
              <Link
                to="/login"
                className="bg-amber-600 text-white px-5 py-2 rounded-3xl font-semibold hover:bg-blue-500 transition duration-300"
              >
                Login / Signup
              </Link>
            </div>
          </nav>
  );
}
