import React, { useEffect, useState } from "react";
import { themeChange } from "theme-change";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    themeChange(false);
  }, []);

  return (
    <nav className="sticky top-0 z-10">
      <div className="navbar bg-base-100 shadow-sm">
        {/* Navbar Start */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/trending">Trending</Link>
              </li>
              <li>
                <Link to="/search">Popular</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center">
          <Link
            to="/"
            className="btn btn-ghost text-xl rounded-3xl hidden md:inline"
          >
            MovieGO
          </Link>
        </div>

        {/* Navbar End */}
        <div className="navbar-end">
          {/* <input
            type="text"
            placeholder="Search Movies"
            className="input rounded-2xl mx-4"
          />
          <button className="btn btn-ghost btn-circle mx-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button> */}

          {/* Theme Toggle */}
          <label className="swap swap-rotate">
            <input type="checkbox" />

            {/* Light icon (Sun) */}
            <svg
              data-set-theme="light"
              data-act-class="ACTIVECLASS"
              className="swap-on fill-current w-8 h-8"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M5.64 17l-.71.71a1 1 0 001.41 1.41l.71-.71a1 1 0 10-1.41-1.41zM12 5a1 1 0 00-1-1V3a1 1 0 102 0v1a1 1 0 00-1 1zm6.36 12l.71.71a1 1 0 001.41-1.41l-.71-.71a1 1 0 00-1.41 1.41zM12 19a1 1 0 00-1 1v1a1 1 0 102 0v-1a1 1 0 00-1-1zm7-7a1 1 0 00-1-1h-1a1 1 0 100 2h1a1 1 0 001-1zM6 12a1 1 0 00-1-1H4a1 1 0 100 2h1a1 1 0 001-1zm12.07-4.93l-.71-.71a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41-1.41zM7.05 6.34l-.71-.71A1 1 0 104.93 7.05l.71.71A1 1 0 107.05 6.34zM12 8a4 4 0 104 4 4 4 0 00-4-4z" />
            </svg>

            {/* Dark icon (Moon) */}
            <svg
              data-set-theme="black"
              data-act-class="ACTIVECLASS"
              className="swap-off fill-current w-8 h-8"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M21.64 13a1 1 0 00-1.05-.14A8.05 8.05 0 0117.22 13 8.15 8.15 0 019.08 5.49a8.59 8.59 0 01.25-2A1 1 0 008 2.36a10.14 10.14 0 1013.64 10.69z" />
            </svg>
          </label>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
