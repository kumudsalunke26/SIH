// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import React from 'react'

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Dashboard from "./pages/Dashboard";
// import Application from "./pages/Application";
// import BorrowerDetails from "./pages/BorrowerDetails";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import AboutUs from "./pages/AboutUs";
// import ContactUs from "./pages/ContactUs";
// import Login from "./pages/Login";
// import Signup from "./pages/SignUp";
// import SignUp from "./pages/SignUp";
// import "./index.css";
// import React from "react";


// function App() {


//   return (
//     <>
//     <div className='bg-amber-700'>
//       Hello World
//     </div>
//     </>
//   )
// }

// export default App


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Application from "./pages/Application";
import RecentApplications from "./pages/RecentApplications";
import BorrowerDetails from "./pages/BorrowerDetails";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp"; // ✅ only one import
import "./index.css";
import React from "react";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navbar always on top */}
        <Navbar />

        {/* Main content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/application" element={<Application />} />
            <Route path="/recent-applications" element={<RecentApplications />} />
            <Route path="/borrower-details" element={<BorrowerDetails />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </main>

        {/* Footer always at bottom */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
