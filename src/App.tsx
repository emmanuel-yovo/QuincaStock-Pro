import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import LoginPage from './pages/LoginPage';
import UsersPage from './pages/UsersPage';
import CatalogPage from './pages/CatalogPage';
import { useAuthStore } from './store/auth.store';

import { StockDashboard } from './pages/stock/StockDashboard';
import { StockList } from './pages/stock/StockList';
import { StockHistory } from './pages/stock/StockHistory';
import StockLayout from './pages/stock/StockLayout';

import POSLayout from './pages/pos/POSLayout';
import { POSPage } from './pages/pos/POSPage';
import { SalesHistoryPage } from './pages/pos/SalesHistoryPage';
import { ReceiptPreviewPage } from './pages/pos/ReceiptPreviewPage';
import { CompanySettingsPage } from './pages/settings/CompanySettingsPage';

import { SuppliersPage } from './pages/suppliers/SuppliersPage';
import { SupplierDetailPage } from './pages/suppliers/SupplierDetailPage';
import { PurchasesPage } from './pages/purchases/PurchasesPage';
import { NewPurchasePage } from './pages/purchases/NewPurchasePage';
import { PurchaseDetailPage } from './pages/purchases/PurchaseDetailPage';

import { FinanceDashboard } from './pages/finance/FinanceDashboard';
import { ExpensesPage } from './pages/finance/ExpensesPage';
import { CashReportPage } from './pages/finance/CashReportPage';
import { ReceivablesPage } from './pages/finance/ReceivablesPage';

import { CustomersPage } from './pages/customers/CustomersPage';
import { CustomerDetailPage } from './pages/customers/CustomerDetailPage';

import { InventoryPage } from './pages/inventory/InventoryPage';
import { CashSessionsPage } from './pages/finance/CashSessionsPage';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { AuditLogPage } from './pages/settings/AuditLogPage';

// Pages placeholders

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="catalog" element={<CatalogPage />} />
          <Route path="stock" element={<StockLayout />}>
            <Route index element={<StockDashboard />} />
            <Route path="list" element={<StockList />} />
            <Route path="history" element={<StockHistory />} />
          </Route>
          <Route path="pos" element={<POSLayout />}>
            <Route index element={<POSPage />} />
            <Route path="history" element={<SalesHistoryPage />} />
            <Route path="receipt/:saleId" element={<ReceiptPreviewPage />} />
          </Route>
          
          <Route path="suppliers">
            <Route index element={<SuppliersPage />} />
            <Route path=":id" element={<SupplierDetailPage />} />
          </Route>

          <Route path="purchases">
            <Route index element={<PurchasesPage />} />
            <Route path="new" element={<NewPurchasePage />} />
            <Route path=":id" element={<PurchaseDetailPage />} />
          </Route>

          <Route path="inventory" element={<InventoryPage />} />

          <Route path="customers">
            <Route index element={<CustomersPage />} />
            <Route path=":id" element={<CustomerDetailPage />} />
          </Route>

          <Route path="finance">
            <Route index element={<FinanceDashboard />} />
            <Route path="expenses" element={<ExpensesPage />} />
            <Route path="cash-report" element={<CashReportPage />} />
            <Route path="receivables" element={<ReceivablesPage />} />
            <Route path="cash-sessions" element={<CashSessionsPage />} />
          </Route>

          <Route path="settings/company" element={<CompanySettingsPage />} />
          <Route path="settings/audit" element={<AuditLogPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
