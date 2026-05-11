import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    // Navigate to search results page or marketplace with query
    navigate(`/marketplace?search=${encodeURIComponent(search)}`);
    setSearch("");
  };

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center p-6 bg-green-700 text-white shadow-lg">
      {/* Logo */}
      <div className="flex items-center justify-between w-full md:w-auto">
        <Link to="/" className="text-2xl font-bold">FarmRent</Link>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center space-x-4 mt-4 md:mt-0">
        <Link to="/about" className="hover:text-yellow-300 transition">About</Link>
        <Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link>

        {/* Search bar only for logged-in users */}
        {user && (
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="text"
              placeholder="Search machinery..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-1 rounded-l-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              type="submit"
              className="bg-yellow-400 px-3 py-1 rounded-r-lg text-gray-900 font-semibold hover:bg-yellow-300 transition"
            >
              Search
            </button>
          </form>
        )}

        {/* User Info */}
        {user && (
          <div className="flex items-center space-x-4 ml-4">
            <span>{user.name} ({user.role})</span>
            <button
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-500 transition"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        )}

        {/* Login/Register Links if not logged in */}
        {!user && (
          <>
            <Link
              to="/auth"
              className="bg-yellow-400 text-gray-900 px-3 py-1 rounded hover:bg-yellow-300 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-white text-gray-900 px-3 py-1 rounded hover:bg-gray-200 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
