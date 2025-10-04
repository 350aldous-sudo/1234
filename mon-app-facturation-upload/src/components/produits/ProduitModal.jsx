import React from 'react';
import { X } from 'lucide-react';

export default function ProduitModal({ modal, setModal, editItem, formProduit, setFormProduit, addProduit, notify, isMobile }) {
  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 ${isMobile ? '' : ''}`}>
      <div className={`bg-white rounded-xl w-full ${isMobile ? 'h-full flex flex-col' : 'max-w-md max-h-screen overflow-y-auto'}`}>
        <div className={`${isMobile ? 'flex-none' : ''} flex justify-between items-center ${isMobile ? 'p-4 border-b' : 'p-6 mb-6'}`}>
          <h3 className="text-xl md:text-2xl font-bold text-gray-900">{editItem ? 'Modifier Produit' : 'Nouveau Produit'}</h3>
          <button onClick={() => setModal('')} className="text-gray-400 hover:text-gray-600">
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>
        <div className={`${isMobile ? 'flex-1 overflow-auto p-4' : 'px-6'} grid gap-4`}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Designation</label>
            <input type="text" placeholder="Nom du produit" value={formProduit.nom} onChange={e => setFormProduit({ ...formProduit, nom: e.target.value })} className="p-3 border border-gray-200 rounded-lg w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Categorie</label>
            <input type="text" placeholder="Categorie" value={formProduit.categorie} onChange={e => setFormProduit({ ...formProduit, categorie: e.target.value })} className="p-3 border border-gray-200 rounded-lg w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Prix</label>
            <input type="number" placeholder="Prix unitaire" value={formProduit.prix} onChange={e => setFormProduit({ ...formProduit, prix: Number(e.target.value) })} className="p-3 border border-gray-200 rounded-lg w-full" />
          </div>
        </div>
        <div className={`${isMobile ? 'flex-none p-4 border-t' : 'p-6'}`}>
          <button onClick={() => {
            if (editItem) {
              setProduits(produits.map(p => p.id === editItem.id ? { ...editItem, ...formProduit } : p));
              notify('Produit modifie');
            } else {
              addProduit();
            }
            setModal('');
          }} className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 font-medium text-base md:text-lg w-full">
            {editItem ? 'Modifier' : 'Ajouter'}
          </button>
        </div>
      </div>
    </div>
  );
}