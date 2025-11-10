import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  return (
    <nav className="w-full h-[100px] flex justify-between items-center px-16 py-6 bg-white shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <FontAwesomeIcon icon={faLaptopCode} className="text-3xl text-[#D4AF37]" />
        <h1 className="text-xl font-bold text-gray-700">Weekend</h1>
      </div>

      {/* Search Bar */}
      <div className="flex items-center bg-white shadow-sm rounded-lg px-4 py-3 w-[350px] border border-gray-300">
        <FontAwesomeIcon icon={faMagnifyingGlass} className="text-gray-500 text-sm mr-3" />
        <input
          type="text"
          placeholder="Search courses..."
          className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-sm bg-transparent"
        />
        <select className="bg-transparent text-gray-600 outline-none border-none cursor-pointer text-sm border-l border-gray-300 pl-3 ml-3">
          <option>Explore</option>
          <option>Courses</option>
          <option>Tutors</option>
        </select>
      </div>

      {/* Navigation Links */}
      <div className="flex gap-8 text-gray-700 font-medium">
        <a href="/" className="text-[#24BB8C] font-semibold">Home</a>
        <a href="/about" className="hover:text-[#24BB8C] transition-colors">About us</a>
        <a href="#" className="hover:text-[#24BB8C] transition-colors">Courses</a>
        <a href="/contact" className="hover:text-[#24BB8C] transition-colors">Contact us</a>
        <a href="#" className="hover:text-[#24BB8C] transition-colors">FAQ's</a>
      </div>

      {/* Auth Buttons */}
      <div className="flex gap-4 items-center">
        <button className="text-gray-700 font-medium hover:text-[#24BB8C] transition-colors px-4 py-2">
          Sign In
        </button>
        <button className="bg-[#24BB8C] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#1ea578] transition-colors shadow-md">
          Create Free Account
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
