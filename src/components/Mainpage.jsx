import React from "react";
import { Link } from "react-router-dom";

import bgImage from "../assets/bg4.png";   // new abstract background
import faceImage from "../assets/face.png";
import logoImage from "../assets/prowesstics-logo.png";

const MainPage = () => {
  return (
    <div
      className="relative h-screen w-screen flex flex-col overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/40 -z-10"></div>

      {/* Navbar */}
      <nav className="absolute top-0 w-full flex items-center justify-between px-10 py-4 z-20">
        <img
          src={logoImage}
          alt="Prowesstics Logo"
          className="h-28 w-auto object-contain"
        />
        <ul className="flex gap-8 text-white text-lg font-medium">
          <li><a href="#home" className="hover:text-[#00ffff]">Home</a></li>
          <li><a href="#menu" className="hover:text-[#00ffff]">Menu</a></li>
          <li><a href="#gallery" className="hover:text-[#00ffff]">Gallery</a></li>
          <li><a href="#location" className="hover:text-[#00ffff]">Location</a></li>
          <li><a href="#contact" className="hover:text-[#00ffff]">Contact</a></li>
        </ul>
        <div className="flex gap-4">
          <Link to="/login">
            <button className="px-4 py-2 border border-[#00ffff] text-[#00ffff] rounded hover:bg-[#00ffff] hover:text-black transition">
              Sign In
            </button>
          </Link>
          <Link to="/register">
            <button className="px-4 py-2 bg-[#00ffff] text-black rounded hover:bg-white hover:text-black transition">
              Sign Up
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full px-20">
        {/* Left Text */}
        <div className="flex-1 max-w-xl mt-28 md:mt-0">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight text-white drop-shadow-lg">
            The New <span className="text-[#00ffff]">Artificial Intelligence</span> Platform
          </h1>
          <p className="text-lg mb-8 text-gray-100 drop-shadow-md">
            Explore data-driven intelligence, smart insights, and the future of automation.
          </p>
          <Link to="/register">
            <button className="px-6 py-3 bg-[#00ffff] text-black rounded-lg text-lg font-semibold hover:bg-white hover:text-black transition shadow-lg hover:shadow-[#00ffff]/50">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
