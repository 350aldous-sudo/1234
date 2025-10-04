import React from 'react';
import { FileText, Users, Package, Settings, Upload, LayoutDashboard } from 'lucide-react';

export default function Sidebar({ page, setPage, sidebarOpen, setSidebarOpen, isMobile }) {
  const NavButton = ({ onClick, isActive, icon: Icon, label }) => {
    return (
      <button 
        onClick={onClick} 
        className={isActive ? 
          `flex items-center ${sidebarOpen ? 'justify-start' : 'justify-center'} gap-3 w-full px-3 py-3 md:py-2.5 rounded-lg mb-1 text-sm bg-blue-50 text-blue-600 font-medium transition-all ${sidebarOpen ? '' : 'hover:scale-110'}` : 
          `flex items-center ${sidebarOpen ? 'justify-start' : 'justify-center'} gap-3 w-full px-3 py-3 md:py-2.5 rounded-lg mb-1 text-sm text-gray-600 hover:bg-gray-50 transition-all ${sidebarOpen ? '' : 'hover:scale-110'}`
        }
      >
        <Icon size={sidebarOpen ? 20 : 32} strokeWidth={1.5} />
        {sidebarOpen && <span>{label}</span>}
      </button>
    );
  };

  return (
    <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r h-screen overflow-y-auto transition-all duration-300`}>
      <div className={`${sidebarOpen ? 'p-6' : 'p-3'}`}>
        <div className={`flex items-center ${sidebarOpen ? 'gap-3' : 'justify-center'} mb-8`}>
          <div className={`${sidebarOpen ? 'w-10 h-10' : 'w-12 h-12'} bg-blue-600 rounded-lg flex items-center justify-center`}>
            <FileText size={sidebarOpen ? 24 : 28} className="text-white" strokeWidth={1.5} />
          </div>
          {sidebarOpen && (
            <div>
              <h1 className="text-lg font-bold text-gray-900">FacturePro</h1>
              <p className="text-xs text-gray-500">Gestion de factures</p>
            </div>
          )}
        </div>
        <div className="mb-6">
          {sidebarOpen && <p className="text-xs text-gray-500 mb-2 px-3 uppercase tracking-wider">Navigation</p>}
          <NavButton onClick={() => setPage('dashboard')} isActive={page === 'dashboard'} icon={LayoutDashboard} label="Tableau de bord" />
          <NavButton onClick={() => setPage('factures')} isActive={page === 'factures'} icon={FileText} label="Factures" />
          <NavButton onClick={() => setPage('clients')} isActive={page === 'clients'} icon={Users} label="Clients" />
          <NavButton onClick={() => setPage('produits')} isActive={page === 'produits'} icon={Package} label="Produits" />
          <NavButton onClick={() => setPage('import')} isActive={page === 'import'} icon={Upload} label="Importer CSV" />
          <NavButton onClick={() => setPage('params')} isActive={page === 'params'} icon={Settings} label="Parametres" />
        </div>
      </div>
    </div>
  );
}