import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './routes/ProtectedRoute';

// Auth
import LoginPage from './pages/auth/LoginPage';
import ProfilePage from './pages/auth/ProfilePage';
import ChangePasswordPage from './pages/auth/ChangePasswordPage';

// Dashboard
import DashboardPage from './pages/dashboard/DashboardPage';

// Users
import UserListPage from './pages/users/UserListPage';
import CreateUserPage from './pages/users/CreateUserPage';
import EditUserPage from './pages/users/EditUserPage';
import ViewUserPage from './pages/users/ViewUserPage';

// Roles
import RoleListPage from './pages/roles/RoleListPage';
import CreateRolePage from './pages/roles/CreateRolePage';
import EditRolePage from './pages/roles/EditRolePage';
import RoleDetailsPage from './pages/roles/RoleDetailsPage';

// Permissions
import PermissionListPage from './pages/permissions/PermissionListPage';
import AssignPermissionsPage from './pages/permissions/AssignPermissionsPage';

// Medicines
import MedicineListPage from './pages/medicines/MedicineListPage';
import AddMedicinePage from './pages/medicines/AddMedicinePage';
import EditMedicinePage from './pages/medicines/EditMedicinePage';
import ViewMedicinePage from './pages/medicines/ViewMedicinePage';

// Categories
import CategoryListPage from './pages/categories/CategoryListPage';
import AddCategoryPage from './pages/categories/AddCategoryPage';
import EditCategoryPage from './pages/categories/EditCategoryPage';

// Suppliers
import SupplierListPage from './pages/suppliers/SupplierListPage';
import AddSupplierPage from './pages/suppliers/AddSupplierPage';
import EditSupplierPage from './pages/suppliers/EditSupplierPage';
import SupplierDetailsPage from './pages/suppliers/SupplierDetailsPage';

// Customers
import CustomerListPage from './pages/customers/CustomerListPage';
import AddCustomerPage from './pages/customers/AddCustomerPage';
import EditCustomerPage from './pages/customers/EditCustomerPage';
import CustomerDetailsPage from './pages/customers/CustomerDetailsPage';

// Purchases
import PurchaseListPage from './pages/purchases/PurchaseListPage';
import CreatePurchasePage from './pages/purchases/CreatePurchasePage';
import PurchaseDetailsPage from './pages/purchases/PurchaseDetailsPage';

// Sales
import SaleListPage from './pages/sales/SaleListPage';
import CreateSalePage from './pages/sales/CreateSalePage';
import SaleDetailsPage from './pages/sales/SaleDetailsPage';

// Inventory
import InventoryOverviewPage from './pages/inventory/InventoryOverviewPage';
import LowStockPage from './pages/inventory/LowStockPage';
import ExpiryTrackingPage from './pages/inventory/ExpiryTrackingPage';
import StockAdjustmentPage from './pages/inventory/StockAdjustmentPage';

// Reports
import SalesReportPage from './pages/reports/SalesReportPage';
import PurchaseReportPage from './pages/reports/PurchaseReportPage';
import InventoryReportPage from './pages/reports/InventoryReportPage';
import ExpiryReportPage from './pages/reports/ExpiryReportPage';
import ProfitReportPage from './pages/reports/ProfitReportPage';

// Settings
import GeneralSettingsPage from './pages/settings/GeneralSettingsPage';
import SystemSettingsPage from './pages/settings/SystemSettingsPage';
import BackupRestorePage from './pages/settings/BackupRestorePage';

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          {/* Dashboard */}
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Profile */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />

          {/* Users */}
          <Route path="/users" element={<UserListPage />} />
          <Route path="/users/create" element={<CreateUserPage />} />
          <Route path="/users/:id/edit" element={<EditUserPage />} />
          <Route path="/users/:id" element={<ViewUserPage />} />

          {/* Roles */}
          <Route path="/roles" element={<RoleListPage />} />
          <Route path="/roles/create" element={<CreateRolePage />} />
          <Route path="/roles/:id/edit" element={<EditRolePage />} />
          <Route path="/roles/:id" element={<RoleDetailsPage />} />

          {/* Permissions */}
          <Route path="/permissions" element={<PermissionListPage />} />
          <Route path="/permissions/assign" element={<AssignPermissionsPage />} />

          {/* Medicines */}
          <Route path="/medicines" element={<MedicineListPage />} />
          <Route path="/medicines/create" element={<AddMedicinePage />} />
          <Route path="/medicines/:id/edit" element={<EditMedicinePage />} />
          <Route path="/medicines/:id" element={<ViewMedicinePage />} />

          {/* Categories */}
          <Route path="/categories" element={<CategoryListPage />} />
          <Route path="/categories/create" element={<AddCategoryPage />} />
          <Route path="/categories/:id/edit" element={<EditCategoryPage />} />

          {/* Suppliers */}
          <Route path="/suppliers" element={<SupplierListPage />} />
          <Route path="/suppliers/create" element={<AddSupplierPage />} />
          <Route path="/suppliers/:id/edit" element={<EditSupplierPage />} />
          <Route path="/suppliers/:id" element={<SupplierDetailsPage />} />

          {/* Customers */}
          <Route path="/customers" element={<CustomerListPage />} />
          <Route path="/customers/create" element={<AddCustomerPage />} />
          <Route path="/customers/:id/edit" element={<EditCustomerPage />} />
          <Route path="/customers/:id" element={<CustomerDetailsPage />} />

          {/* Purchases */}
          <Route path="/purchases" element={<PurchaseListPage />} />
          <Route path="/purchases/create" element={<CreatePurchasePage />} />
          <Route path="/purchases/:id" element={<PurchaseDetailsPage />} />

          {/* Sales */}
          <Route path="/sales" element={<SaleListPage />} />
          <Route path="/sales/create" element={<CreateSalePage />} />
          <Route path="/sales/:id" element={<SaleDetailsPage />} />

          {/* Inventory */}
          <Route path="/inventory" element={<InventoryOverviewPage />} />
          <Route path="/inventory/low-stock" element={<LowStockPage />} />
          <Route path="/inventory/expiry-tracking" element={<ExpiryTrackingPage />} />
          <Route path="/inventory/stock-adjustment" element={<StockAdjustmentPage />} />

          {/* Reports */}
          <Route path="/reports/sales" element={<SalesReportPage />} />
          <Route path="/reports/purchases" element={<PurchaseReportPage />} />
          <Route path="/reports/inventory" element={<InventoryReportPage />} />
          <Route path="/reports/expiry" element={<ExpiryReportPage />} />
          <Route path="/reports/profit" element={<ProfitReportPage />} />

          {/* Settings */}
          <Route path="/settings/general" element={<GeneralSettingsPage />} />
          <Route path="/settings/system" element={<SystemSettingsPage />} />
          <Route path="/settings/backup" element={<BackupRestorePage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
