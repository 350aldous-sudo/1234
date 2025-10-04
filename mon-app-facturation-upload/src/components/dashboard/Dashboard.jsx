import React from 'react';
import { FileText, Users, Package } from 'lucide-react';

export default function Dashboard({ 
  factures, 
  clients, 
  produits, 
  totalRevenu, 
  setPage 
}) {
  return (
    <div>
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Tableau de bord</h2>
        <p className="text-sm md:text-base text-gray-500">Vue d'ensemble de votre activité de facturation</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 md:mb-8">
        <StatCard 
          title="Total Factures" 
          value={factures.length} 
          icon={<FileText size={18} className="text-blue-500" strokeWidth={1.5} />}
          color="bg-blue-50"
        />
        <StatCard 
          title="Clients Actifs" 
          value={clients.length} 
          icon={<Users size={18} className="text-purple-500" strokeWidth={1.5} />}
          color="bg-purple-50"
        />
        <StatCard 
          title="Produits" 
          value={produits.length} 
          icon={<Package size={18} className="text-orange-500" strokeWidth={1.5} />}
          color="bg-orange-50"
        />
        <StatCard 
          title="Revenu Total" 
          value={`${totalRevenu.toFixed(0)} €`} 
          icon={<div className="text-lg font-bold text-green-500">€</div>}
          color="bg-green-50"
        />
      </div>

      <WelcomeCard setPage={setPage} />
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3 md:p-4">
      <p className="text-xs text-gray-500 mb-1">{title}</p>
      <div className="flex items-center justify-between">
        <p className="text-xl md:text-2xl font-bold text-gray-900">{value}</p>
        <div className={`w-8 h-8 md:w-10 md:h-10 ${color} rounded-lg flex items-center justify-center`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function WelcomeCard({ setPage }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 text-center">
      <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-50 rounded-xl mx-auto mb-4 md:mb-6 flex items-center justify-center">
        <FileText size={40} className="text-blue-500" strokeWidth={1.5} />
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">Bienvenue sur FacturePro</h3>
      <p className="text-sm md:text-base text-gray-500 max-w-2xl mx-auto mb-4 md:mb-6">
        Commencez par ajouter vos clients et produits, puis créez votre première facture professionnelle.
      </p>
      <div className="flex flex-col md:flex-row gap-3 justify-center">
        <button onClick={() => setPage('clients')} className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium">
          Ajouter un client
        </button>
        <button onClick={() => setPage('factures')} className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
          Créer une facture
        </button>
      </div>
    </div>
  );
}