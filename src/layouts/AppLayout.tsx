import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';
import { Button } from '../components/ui/button';
import {
  LogOut,
  Users,
  Package,
  ShoppingCart,
  LayoutDashboard,
  Database,
  ClipboardList,
  Banknote,
  ShieldAlert,
} from 'lucide-react';

export default function AppLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await window.electron.auth.logout();
      logout();
      navigate('/login');
    } catch (e) {
      console.error('Erreur de déconnexion', e);
    }
  };

  const hasUsersRead = user?.permissions.includes('users:read');

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      <aside className="w-64 bg-slate-900 text-white flex flex-col p-4 shadow-xl">
        <h1 className="text-xl font-bold mb-8 text-center flex items-center justify-center gap-2">
          <Database className="w-6 h-6" /> QuincaStock Pro
        </h1>

        <nav className="flex flex-col gap-2 flex-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded transition-colors"
          >
            <LayoutDashboard className="w-5 h-5" /> Tableau de bord
          </Link>
          <Link
            to="/catalog"
            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded transition-colors"
          >
            <Package className="w-5 h-5" /> Catalogue
          </Link>
          <Link
            to="/stock"
            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded transition-colors"
          >
            <Database className="w-5 h-5" /> Stock
          </Link>
          <Link
            to="/pos"
            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded transition-colors"
          >
            <ShoppingCart className="w-5 h-5" /> Caisse
          </Link>
          <Link
            to="/inventory"
            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded transition-colors"
          >
            <ClipboardList className="w-5 h-5" /> Inventaire
          </Link>
          <Link
            to="/finance/cash-sessions"
            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded transition-colors"
          >
            <Banknote className="w-5 h-5" /> Clôtures
          </Link>
          <Link
            to="/settings/audit"
            className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded transition-colors"
          >
            <ShieldAlert className="w-5 h-5" /> Audit
          </Link>
          {hasUsersRead && (
            <Link
              to="/users"
              className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded transition-colors mt-4 bg-slate-800/50"
            >
              <Users className="w-5 h-5 text-blue-400" /> Administration
            </Link>
          )}
        </nav>

        <div className="mt-auto border-t border-slate-700 pt-4 space-y-4">
          <div className="px-4 text-sm text-slate-300">
            <p className="font-semibold text-white">{user?.name}</p>
            <p className="text-xs truncate">{user?.email}</p>
          </div>
          <Button
            variant="destructive"
            className="w-full flex items-center gap-2"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" /> Déconnexion
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
