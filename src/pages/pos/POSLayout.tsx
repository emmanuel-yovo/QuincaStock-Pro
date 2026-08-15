import { Outlet, Link, useLocation } from 'react-router-dom';

export default function POSLayout() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path
      ? 'border-b-2 border-blue-600 text-blue-600'
      : 'text-muted-foreground hover:text-foreground';
  };

  return (
    <div className="flex flex-col h-full">
      <div className="border-b px-8 py-4">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Caisse & POS</h1>
        <nav className="flex space-x-6 text-sm font-medium">
          <Link to="/pos" className={`pb-2 ${isActive('/pos')}`}>
            Terminal de Vente
          </Link>
          <Link to="/pos/history" className={`pb-2 ${isActive('/pos/history')}`}>
            Historique des Ventes
          </Link>
        </nav>
      </div>
      <div className="flex-1 overflow-hidden p-8 bg-slate-50/50">
        <Outlet />
      </div>
    </div>
  );
}
