import { Outlet, Link, useLocation } from 'react-router-dom';

export default function StockLayout() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path
      ? 'border-b-2 border-blue-600 text-blue-600'
      : 'text-muted-foreground hover:text-foreground';
  };

  return (
    <div className="flex flex-col h-full">
      <div className="border-b px-8 py-4">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Gestion de Stock</h1>
        <nav className="flex space-x-6 text-sm font-medium">
          <Link to="/stock" className={`pb-2 ${isActive('/stock')}`}>
            Tableau de Bord
          </Link>
          <Link to="/stock/list" className={`pb-2 ${isActive('/stock/list')}`}>
            État du Stock
          </Link>
          <Link to="/stock/history" className={`pb-2 ${isActive('/stock/history')}`}>
            Historique des Mouvements
          </Link>
        </nav>
      </div>
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
