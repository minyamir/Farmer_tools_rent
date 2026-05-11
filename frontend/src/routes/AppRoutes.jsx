import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "../pages/Landing";
import Auth from "../pages/Auth";
import Register from "../pages/Register";
import OwnerDashboard from "../pages/OwnerDashboard";
import AddMachine from "../pages/AddMachine";
import Marketplace from "../pages/Marketplace";
import Booking from "../pages/Booking";
import MyBookings from "../pages/MyBookings";
import { useAuth } from "../context/AuthContext";

export default function AppRoutes() {
  const { user, loading } = useAuth();

  // Show loading until user is fetched
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Landing Page */}
      <Route path="/" element={<Landing />} />

      {/* Auth Routes */}
      <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" replace />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/" replace />} />

      {/* Owner Routes */}
      <Route
        path="/dashboard"
        element={user?.role === "owner" ? <OwnerDashboard /> : <Navigate to="/" replace />}
      />
      <Route
        path="/add-machine"
        element={user?.role === "owner" ? <AddMachine /> : <Navigate to="/" replace />}
      />

      {/* Renter Routes */}
      <Route
        path="/marketplace"
        element={user?.role === "renter" ? <Marketplace /> : <Navigate to="/" replace />}
      />
      <Route
        path="/booking/:id"
        element={user?.role === "renter" ? <Booking /> : <Navigate to="/" replace />}
      />
      <Route
        path="/my-bookings"
        element={user?.role === "renter" ? <MyBookings /> : <Navigate to="/" replace />}
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
