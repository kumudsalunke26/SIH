import React from "react";
import { Link } from "react-router-dom";
// import fintrustLogo from "../assets/fintrust-logo.png";
import bghome1 from "../assets/bghome1.jpg"; // <-- replace with your image path
import OIP2 from "../assets/OIP2.jpg";
import newl from "../assets/newl.png";

const Home = () => {
  return (
    <div>
      {/* Navbar */}
      

      {/* Hero Section */}
      <header
  className="relative h-[90vh] flex flex-col items-center justify-start text-center bg-center bg-cover pt-20"
  style={{ backgroundImage: `url(${OIP2})` }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent z-0"></div>

  {/* Content */}
  <div className="relative z-10 text-center px-6 flex flex-col items-center">
    
    {/* Logo */}
    <img
      src={newl}   // replace with your logo import
      alt="FinTrust Logo"
      className="h-32 w-auto mb-6"
    />

    {/* Heading */}
    <h1 className="text-5xl font-extrabold mb-4 text-white">
      Welcome to <span className="text-blue-950">FinTrust</span>
    </h1>

    {/* Subtext */}
    <p className="text-lg max-w-2xl mx-auto mb-6 text-white font-semibold">
      Secure and reliable financial solutions at your fingertips.
    </p>
    <p className="text-lg max-w-2xl mx-auto mb-6 text-blue-950 font-semibold">
      Lending Made Simple!
    </p>
    <Link
      to="/application"
      className="inline-block bg-green-600 text-white font-bold px-8 py-3 rounded-xl shadow-lg hover:bg-green-700 hover:scale-105 transition transform duration-300 ease-in-out"
    >
      Start Your Application
    </Link>
  </div>
</header>






      {/* Footer
      <footer className="bg-gray-800 text-white py-6 text-center mt-12">
        <p>© {new Date().getFullYear()} FinTrust. All rights reserved.</p>
      </footer> */}
    </div>
  );
};

export default Home;
