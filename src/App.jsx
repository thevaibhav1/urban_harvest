import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import MainLayout from "./layouts/MainLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProductManagement from "./pages/ProductManagement";

function App() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <Routes>
      {/* Public Route */}
      <Route
        path="/login"
        element={!isAuthenticated ? <Login /> : <Navigate to="/" />}
      />

      {/* Protected Routes */}
      <Route
        element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" />}
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<ProductManagement />} />
      </Route>
    </Routes>
  );
}

export default App;
