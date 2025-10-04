import React from 'react';
import { Moon, Sun, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Header({ page, setPage, theme, setTheme, sidebarOpen, setSidebarOpen, isMobile }) {
  return (
    <div className="bg-white border-b p-4 flex justify-between items-center">
      {isMobile ? (
        <>
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {page === 'dashboard' ? 'Tableau de bord' : 
               page === 'factures' ? 'Factures' :
               page === 'clients' ? 'Clients' :
               page === 'produits' ? 'Produits' :
               page === 'import' ? 'Import CSV' :
               'Paramètres'}
            </h3>
          </div>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 hover:bg-gray-50 rounded-lg">
            {theme === 'dark' ? <Sun size={20} className="text-gray-700" strokeWidth={1.5} /> : <Moon size={20} className="text-gray-700" strokeWidth={1.5} />}
          </button>
        </>
      ) : (
        <>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-50 rounded-lg">
            {sidebarOpen ? <ChevronLeft size={24} className="text-gray-700" strokeWidth={1.5} /> : <ChevronRight size={24} className="text-gray-700" strokeWidth={1.5} />}
          </button>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 hover:bg-gray-50 rounded-lg">
            {theme === 'dark' ? <Sun size={24} className="text-gray-700" strokeWidth={1.5} /> : <Moon size={24} className="text-gray-700" strokeWidth={1.5} />}
          </button>
        </>
      )}
    </div>
  );
}