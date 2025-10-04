import React from 'react';
import { X, Trash2 } from 'lucide-react';

export default function FactureModal({ modal, setModal, formFacture, setFormFacture, clients, produits, calcTotal, addFacture, notify }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-auto p-4">
      <div className="bg-white p-6 rounded-xl w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="flex justify-between mb-4">
          <h3 className="text-lg md:text-xl font-bold text-gray-900">Nouvelle Facture</h3>
          <button onClick={() => setModal('')}><X strokeWidth={1.5} /></button>
        </div>
        <div className="grid gap-3">
          <select value={formFacture.clientId} onChange={e => setFormFacture({ ...formFacture, clientId: e.target.value })} className="p-2.5 border border-gray-200 rounded-lg">
            <option value="">Selectionner client</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
          </select>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input type="date" value={formFacture.date} onChange={e => setFormFacture({ ...formFacture, date: e.target.value })} className="p-2.5 border border-gray-200 rounded-lg" />
            <input type="date" value={formFacture.echeance} onChange={e => setFormFacture({ ...formFacture, echeance: e.target.value })} className="p-2.5 border border-gray-200 rounded-lg" />
          </div>
          <select value={formFacture.tva} onChange={e => setFormFacture({ ...formFacture, tva: e.target.value })} className="p-2.5 border border-gray-200 rounded-lg">
            <option value="TTC">TTC</option>
            <option value="HT">HT (TVA 20%)</option>
            <option value="SANS">Sans TVA (Montant)</option>
          </select>
          <div className="border-t pt-3">
            <h4 className="font-bold mb-2">Articles</h4>
            {formFacture.articles.map((art, i) => (
              <div key={i} className="grid grid-cols-12 gap-2 mb-2">
                <select value={art.nom} onChange={e => {
                  const prod = produits.find(p => p.nom === e.target.value);
                  const newArts = [...formFacture.articles];
                  newArts[i] = { nom: e.target.value, quantite: art.quantite, prix: prod ? prod.prix : 0 };
                  setFormFacture({ ...formFacture, articles: newArts });
                }} className="col-span-12 md:col-span-6 p-2 border border-gray-200 rounded-lg text-sm">
                  <option value="">Selectionner</option>
                  {produits.map(p => <option key={p.id} value={p.nom}>{p.nom} - {p.prix} €</option>)}
                </select>
                <input type="number" value={art.quantite} onChange={e => {
                  const newArts = [...formFacture.articles];
                  newArts[i].quantite = Number(e.target.value);
                  setFormFacture({ ...formFacture, articles: newArts });
                }} className="col-span-4 md:col-span-2 p-2 border border-gray-200 rounded-lg text-sm" placeholder="Qte" />
                <input type="number" value={art.prix} onChange={e => {
                  const newArts = [...formFacture.articles];
                  newArts[i].prix = Number(e.target.value);
                  setFormFacture({ ...formFacture, articles: newArts });
                }} className="col-span-7 md:col-span-3 p-2 border border-gray-200 rounded-lg text-sm" placeholder="Prix" />
                <button onClick={() => {
                  if (formFacture.articles.length > 1) {
                    setFormFacture({ ...formFacture, articles: formFacture.articles.filter((_, idx) => idx !== i) });
                  }
                }} className="col-span-1 p-2 bg-red-600 text-white rounded-lg"><Trash2 size={16} strokeWidth={1.5} /></button>
              </div>
            ))}
            <button onClick={() => setFormFacture({ ...formFacture, articles: [...formFacture.articles, { nom: '', quantite: 1, prix: 0 }] })} className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium w-full md:w-auto">+ Ligne</button>
          </div>
          <div className="border-t pt-3">
            <p className="text-base md:text-lg">Total: <strong>{calcTotal(formFacture.articles, formFacture.tva).ttc.toFixed(2)} €</strong></p>
          </div>
          <button onClick={addFacture} className="bg-blue-500 text-white p-2.5 rounded-lg hover:bg-blue-600 font-medium">Creer Facture</button>
        </div>
      </div>
    </div>
  );
}