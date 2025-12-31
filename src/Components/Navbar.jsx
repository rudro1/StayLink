import React, { useState, useEffect } from 'react';
import SocailLogin from './SocailLogin';
import { NavLink } from 'react-router';
import Home from '../Pages/Home';
import About from '../Pages/About';
import Contact from '../Pages/Contact';

const Navbar = () => {
  const [dropdown, setdropdown] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Apply theme
  useEffect(() => {
    document.querySelector("html").setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const link = (
    <>
      <li className="m-1 rounded-sm">
        <NavLink
          to="/"
          className="text-lg font-semibold text-primary hover:text-[#d72050] transition duration-300"
        >
          Home
        </NavLink>
      </li>
      <li className="m-1 rounded-sm">
        <NavLink
          to="/about"
          className="text-lg font-semibold text-primary hover:text-[#d72050] transition duration-300"
        >
          About
        </NavLink>
      </li>
      <li className="m-1 rounded-sm">
        <NavLink
          to="/contact"
          className="text-lg font-semibold text-primary hover:text-[#d72050] transition duration-300"
        >
          Contact
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-200 transition-colors duration-300">
      <div className="navbar-start">
        {/* Mobile Dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {link}
          </ul>
        </div>

        {/* Logo */}
        <div className="flex items-center text-3xl font-extrabold">
         <NavLink to={'/'}> <span className="bg-gradient-to-r from-[#403f3f] to-[#d72050] bg-clip-text text-transparent">
            Stay
          </span>
          <span className="text-secondary">Link</span>
          <i className="fa-solid fa-location-dot text-[#d72050] ml-1"></i>
          </NavLink>
        </div>
      </div>

      <div className="navbar-end flex gap-4 relative items-center">
        <SocailLogin />

        {/* 🌗 Dark Mode Toggle */}
        <label className="swap swap-rotate cursor-pointer">
          {/* this hidden checkbox controls the state */}
          <input type="checkbox" onChange={toggleTheme} checked={theme === "dark"} />

          {/* sun icon */}
          <svg
            className="swap-off fill-current w-6 h-6 text-yellow-400"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M5.64 17.657l1.415 1.415L4.23 21.9l-1.414-1.415 2.823-2.828zM11 4V1h2v3h-2zm7.364 13.657l2.828 2.828-1.414 1.415-2.829-2.828 1.415-1.415zM12 8a4 4 0 100 8 4 4 0 000-8zM4 11H1v2h3v-2zm19 0h-3v2h3v-2zm-4.95-7.364l2.829-2.828 1.414 1.414-2.828 2.829-1.415-1.415zM13 4V1h-2v3h2z" />
          </svg>

          {/* moon icon */}
          <svg
            className="swap-on fill-current w-6 h-6 text-gray-200"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M21.64 13.35a9 9 0 11-9.19-11.63 7 7 0 109.19 11.63z" />
          </svg>
        </label>

        {/* Desktop Dropdown */}
        <div onClick={() => setdropdown(!dropdown)} className="dropdown hidden lg:block">
          <div className="btn btn-ghost">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
        </div>

        {/* Dropdown Menu */}
        {dropdown && (
          <div className="absolute top-[60px] z-50 bg-base-200 rounded-md shadow-md">
            <ul className="menu menu-sm p-3 text-gray-800">{link}</ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
