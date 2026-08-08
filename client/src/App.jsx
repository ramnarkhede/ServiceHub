import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Services from "./pages/services/Services";
import Dashboard from "./pages/customer/Dashboard";
import Profile from "./pages/customer/Profile";
import MyBookings from "./pages/customer/MyBookings";
import BookingDetails from "./pages/customer/BookingDetails";
import ProviderDashboard from "./pages/provider/Dashboard";
import MyServices from "./pages/provider/MyServices";
import AddService from "./pages/provider/AddService";
import EditService from "./pages/provider/EditService";
import ProviderBookings from "./pages/provider/Bookings";
import Earnings from "./pages/provider/Earnings";
import ProviderProfile from "./pages/provider/Profile";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminProviders from "./pages/admin/Providers";
import AdminServices from "./pages/admin/Services";
import AdminBookings from "./pages/admin/Bookings";
import AdminPayments from "./pages/admin/Payments";
import AdminProfile from "./pages/admin/Profile";
import Booking from "./pages/booking/Booking";
import Payment from "./pages/payment/Payment";
import AddReview from "./pages/review/AddReview";
import PublicRoute from "./routes/PublicRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import ChangePassword from "./pages/customer/ChangePassword";
import ProviderRegister from "./pages/provider/ProviderRegister";
function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />
      <Route
        path="/customer/dashboard"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["customer"]}>
              <Dashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/dashboard"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["provider"]}>
              <ProviderDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/change-password"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["customer"]}>
              <ChangePassword />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/profile"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["customer"]}>
              <Profile />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/services"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["provider"]}>
              <MyServices />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/profile"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["provider"]}>
              <ProviderProfile />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/services/add"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["provider"]}>
              <AddService />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/services/edit/:id"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["provider"]}>
              <EditService />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/bookings"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["provider"]}>
              <ProviderBookings />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/earnings"
        element={
          <ProtectedRoute>
            <RoleRoute allowedRoles={["provider"]}>
              <Earnings />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/register"
        element={
          <PublicRoute>
            <ProviderRegister />
          </PublicRoute>
        }
      />
      <Route path="/services" element={<Services />} />
      <Route path="/customer/bookings" element={<MyBookings />} />
      <Route path="/customer/bookings/:id" element={<BookingDetails />} />
      <Route path="/admin/users" element={<AdminUsers />} />
      <Route path="/admin/providers" element={<AdminProviders />} />
      <Route path="/admin/services" element={<AdminServices />} />
      <Route path="/admin/bookings" element={<AdminBookings />} />
      <Route path="/admin/payments" element={<AdminPayments />} />
      <Route path="/admin/profile" element={<AdminProfile />} />
      <Route path="/booking/:serviceId" element={<Booking />} />
      <Route path="/payment/:bookingId" element={<Payment />} />
      <Route path="/review/:bookingId" element={<AddReview />} />
    </Routes>
  );
}

export default App;