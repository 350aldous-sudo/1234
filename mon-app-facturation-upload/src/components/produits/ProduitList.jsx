import React from 'react';
import { Package, Plus, Edit, Trash2 } from 'lucide-react';

export default function ProduitList({ produits, setProduits, setPage, deleteItem, setEditItem, setFormProduit, setModal }) {
  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Produits</h2>
          <p className="text-gray-500 text-sm">Gerez votre catalogue</p>
        </div>
        <button onClick={() => { setEditItem(null); setFormProduit({ nom: '', categorie: '', prix: 0 }); setModal('produit'); }} className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2.5 rounded-lg hover:bg-blue-600 font-medium w-full md:w-auto justify-center">
          <Plus size={20} strokeWidth={1.5} /> Nouveau Produit
        </button>
      </div>
      <div className="grid gap-3">
        {produits.map(p => (
          <div key={p.id} className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 flex justify-between items-center">
            <div className="flex-1 min-w-0">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1 truncate">{p.nom}</h3>
              <p className="text-sm text-gray-500">{p.categorie} - {p.prix} €</p>
            </div>
            <div className="flex gap-2 ml-2">
              <button onClick={() => { setEditItem(p); setFormProduit(p); setModal('produit'); }} className="p-2 hover:bg-gray-50 rounded-lg">
                <Edit size={18} className="text-gray-500" strokeWidth={1.5} />
              </button>
              <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteItem('produit', p.id, p.nom); }} className="p-2 hover:bg-red-50 rounded-lg">
                <Trash2 size={18} className="text-red-500" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}