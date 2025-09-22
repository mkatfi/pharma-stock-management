import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./components/pages/Dashboard";
import MedicationList from "./components/pages/MedicationList";
import Statistics from "./components/pages/Statistics";
import StockManagement from "./components/pages/StockManagement";
import LoginPage from "./components/pages/Login";
import RegisterPage from "./components/pages/Register";
import NewProduct from "./components/pages/NewProduct";
import ProductDetails from "./components/pages/ProductDetails";
import ActivityHistory from "./components/pages/ActivityHistory";
import UserManagement from "./components/pages/UserManagement";
import Settings from "./components/pages/Settings";
import Layout from "./Layout";
import Reports from "./components/pages/Reports";
import SupplierManagement from "./components/pages/Supplier";
import CategoriesManagement from "./components/pages/Categories";
import NotificationsPage from "./components/pages/Notifications";
import SecurityPage from "./components/pages/Security";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes (no header/sidebar) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes with Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/activity-history" element={<ActivityHistory />} />
          <Route path="/medication-list" element={<MedicationList />} />
          <Route path="/add-product" element={<NewProduct />} />
          <Route path="/history-logs" element={<ProductDetails />} />
          <Route path="/stock-management" element={<StockManagement />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/user-management" element={<UserManagement />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/supplier-management" element={<SupplierManagement />} />
          <Route path="/categories-management" element={<CategoriesManagement />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/security" element={<SecurityPage />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
