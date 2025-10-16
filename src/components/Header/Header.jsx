import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { AuthContext } from "../../Context/UserContext/UserContext"; // Adjust path as needed

export default function Header() {
  const [open, setOpen] = useState(false);
  const { getCartItemsCount } = useCart();
  const { state, dispatch } = useContext(AuthContext); // Use useContext hook
  const navigate = useNavigate();

  // Extract user and authentication status from state
  const user = state.currentUser;
  const isAuthenticated = state.IsAuthenticated;

  const handleLogout = () => {
    // Call logout function from auth context
    dispatch({
      type: "LOGOUT",
      payload: null,
    });

    // Clear localStorage
    localStorage.removeItem("currentUser");

    // Redirect to login page
    navigate("/login");

    // Close mobile menu if open
    setOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: Logo */}
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12v7a1 1 0 01-1 1H4a1 1 0 01-1-1v-7"
                  />
                </svg>
              </div>

              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-extrabold text-lg text-neutral-800">
                  FoodHouse
                </span>
                <span className="text-xs text-neutral-500 -mt-0.5">
                  Taste. Order. Enjoy.
                </span>
              </div>
            </a>
          </div>

          {/* Center: Navigation (desktop) */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink
              to="/"
              className="text-gray-700 hover:text-orange-500 font-medium">
              Home
            </NavLink>
            <NavLink
              to="/menu"
              className="text-gray-700 hover:text-orange-500 font-medium">
              Menu
            </NavLink>
            <NavLink
              to="/about"
              className="text-gray-700 hover:text-orange-500 font-medium">
              About
            </NavLink>
            <NavLink
              to="/contact"
              className="text-gray-700 hover:text-orange-500 font-medium">
              Contact
            </NavLink>
            <NavLink
              to="/booktable"
              className="text-gray-700 hover:text-orange-500 font-medium">
              BookTable
            </NavLink>
          </nav>

          {/* Right: actions */}
          <div className="flex items-center gap-3">
            {/* Cart icon */}
            <NavLink
              to="/cart"
              className="relative inline-flex items-center p-2 rounded-md hover:bg-gray-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 5m13-5l2 5M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
                />
              </svg>
              {/* Dynamic cart badge */}
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {getCartItemsCount()}
              </span>
            </NavLink>

            {/* User Account / Logout - desktop only */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated && user ? (
                <>
                  {/* User Profile Dropdown */}
                  <div className="relative group">
                    <button className="flex items-center gap-2 text-gray-700 hover:text-orange-600 font-medium">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                      </div>
                      <span className="text-sm">{user.name || user.email}</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {/* Dropdown Menu */}
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-10 border border-gray-200">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-800">
                          {user.name || "User"}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user.email}
                        </p>
                      </div>
                      <NavLink
                        to="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors">
                        My Profile
                      </NavLink>
                      <NavLink
                        to="/orders"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors">
                        My Orders
                      </NavLink>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors flex items-center gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>
                        Logout
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="text-sm text-gray-700 hover:text-orange-600">
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="text-sm bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg shadow">
                    Sign up
                  </NavLink>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100"
              aria-expanded={open}
              aria-label="Toggle menu">
              {open ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 8h16M4 16h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden bg-white border-t ${open ? "block" : "hidden"}`}>
        <div className="px-4 py-3 space-y-2">
          <NavLink
            to="/"
            className="block text-gray-700 py-2 rounded hover:bg-gray-50"
            onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink
            to="/menu"
            className="block text-gray-700 py-2 rounded hover:bg-gray-50"
            onClick={() => setOpen(false)}>
            Menu
          </NavLink>
          <NavLink
            to="/about"
            className="block text-gray-700 py-2 rounded hover:bg-gray-50"
            onClick={() => setOpen(false)}>
            About
          </NavLink>
          <NavLink
            to="/contact"
            className="block text-gray-700 py-2 rounded hover:bg-gray-50"
            onClick={() => setOpen(false)}>
            Contact
          </NavLink>
          <NavLink
            to="/booktable"
            className="block text-gray-700 py-2 rounded hover:bg-gray-50"
            onClick={() => setOpen(false)}>
            BookTable
          </NavLink>

          <div className="pt-2 border-t">
            <NavLink
              to="/cart"
              className="flex items-center gap-2 text-gray-700 py-2"
              onClick={() => setOpen(false)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 5m13-5l2 5M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
                />
              </svg>
              Cart
              <span className="ml-auto bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {getCartItemsCount()}
              </span>
            </NavLink>

            {isAuthenticated && user ? (
              <>
                <div className="px-2 py-3 border-b border-gray-100 mb-2">
                  <p className="text-sm font-semibold text-gray-800">
                    {user.name || "User"}
                  </p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <NavLink
                  to="/profile"
                  className="block text-gray-700 py-2 rounded hover:bg-gray-50"
                  onClick={() => setOpen(false)}>
                  My Profile
                </NavLink>
                <NavLink
                  to="/orders"
                  className="block text-gray-700 py-2 rounded hover:bg-gray-50"
                  onClick={() => setOpen(false)}>
                  My Orders
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="w-full text-left text-red-600 py-2 rounded hover:bg-red-50 flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="block text-gray-700 py-2 rounded hover:bg-gray-50"
                  onClick={() => setOpen(false)}>
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="block bg-orange-500 text-white text-center py-2 rounded mt-2 hover:bg-orange-600"
                  onClick={() => setOpen(false)}>
                  Create account
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
