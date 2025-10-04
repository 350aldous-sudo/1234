import React from 'react';
import { FileText, Plus, Upload, Eye, Edit, Save, Mail, Trash2, MoreVertical } from 'lucide-react';

export default function FactureList({ 
  factures, clients, statuts, filteredFactures, searchTerm, setSearchTerm, filterStatut, setFilterStatut, 
  calcTotal, setPage, deleteItem, setEditItem, setFormFacture, setModal, setMenuOpen, menuOpen, isMobile, openEmailModal 
}) {
  return (
    <div>
      <div className="flex flex-col md:flex-row flex-wrap justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Factures</h2>
          <p className="text-gray-500 text-sm">Gerez vos factures</p>
        </div>
        <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
          <button onClick={() => setPage('import')} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2.5 rounded-lg hover:bg-green-600 font-medium justify-center">
            <Upload size={20} strokeWidth={1.5} /> Import CSV
          </button>
          <button onClick={() => { 
            setEditItem(null);
            const today = new Date();
            const echeance = new Date(today);
            echeance.setDate(echeance.getDate() + 30);
            setFormFacture({ 
              clientId: '', 
              date: today.toISOString().split('T')[0], 
              echeance: echeance.toISOString().split('T')[0], 
              tva: 'TTC', 
              template: 'modern', 
              articles: [{ nom: '', quantite: 1, prix: 0 }] 
            });
            setModal('facture'); 
          }} className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2.5 rounded-lg hover:bg-blue-600 font-medium justify-center">
            <Plus size={20} strokeWidth={1.5} /> Nouvelle Facture
          </button>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input type="text" placeholder="Rechercher..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="flex-1 p-2.5 border border-gray-200 rounded-lg" />
        <select value={filterStatut} onChange={e => setFilterStatut(e.target.value)} className="p-2.5 border border-gray-200 rounded-lg">
          <option value="">Tous les statuts</option>
          {statuts.map(s => <option key={s.id} value={s.id}>{s.nom}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFactures.map(f => {
          const client = clients.find(c => c.id === f.clientId);
          const statut = statuts.find(s => s.id === f.statutId);
          const total = calcTotal(f.articles, f.tva);
          return (
            <div key={f.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-1">{f.numero}</h3>
              <p className="text-sm text-gray-600 mb-1">{client ? client.nom : 'Client inconnu'}</p>
              <p className="text-xs text-gray-500">Date: {f.date}</p>
              <p className="text-xs text-gray-500 mb-3">Échéance: {f.echeance}</p>
              <p className="text-xl font-bold text-gray-900 mb-1">
                {total.ttc.toFixed(2)} €
              </p>
              <p className="text-xs text-gray-500 mb-4">{f.tva === 'SANS' ? 'Montant' : f.tva}</p>
              <div className="w-full px-4 py-2 rounded-lg text-sm text-white text-center font-medium mb-3" style={{ backgroundColor: statut ? statut.couleur : '#gray' }}>
                {statut ? statut.nom : 'Inconnu'}
              </div>
              <select value={f.statutId} onChange={e => {
                setFactures(factures.map(fac => fac.id === f.id ? { ...fac, statutId: e.target.value } : fac));
                notify('Statut modifie');
              }} className="w-full p-2.5 border border-gray-200 rounded-lg text-sm mb-4">
                {statuts.map(s => <option key={s.id} value={s.id}>{s.nom}</option>)}
              </select>
              {isMobile ? (
                <button 
                  onClick={() => setMenuOpen(menuOpen === f.id ? null : f.id)}
                  className="w-full p-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 relative"
                >
                  <MoreVertical size={18} strokeWidth={1.5} className="mx-auto text-gray-600" />
                  {menuOpen === f.id && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(null)}></div>
                      <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
                        <button onClick={() => { setEditItem(f); setModal('voirPdf'); setMenuOpen(null); }} className="flex items-center gap-3 w-full px-4 py-3 hover:bg-blue-50 text-left border-b">
                          <Eye size={18} className="text-blue-500" strokeWidth={1.5} />
                          <span className="text-sm font-medium">Voir</span>
                        </button>
                        <button onClick={() => { 
                          setEditItem(f); 
                          setFormFacture({ 
                            clientId: f.clientId, 
                            date: f.date, 
                            echeance: f.echeance, 
                            tva: f.tva, 
                            template: f.template, 
                            articles: f.articles 
                          }); 
                          setModal('facture'); 
                          setMenuOpen(null); 
                        }} className="flex items-center gap-3 w-full px-4 py-3 hover:bg-purple-50 text-left border-b">
                          <Edit size={18} className="text-purple-500" strokeWidth={1.5} />
                          <span className="text-sm font-medium">Modifier</span>
                        </button>
                        <button onClick={() => { openEmailModal('envoi', f); setMenuOpen(null); }} className="flex items-center gap-3 w-full px-4 py-3 hover:bg-green-50 text-left border-b">
                          <Save size={18} className="text-green-500" strokeWidth={1.5} />
                          <span className="text-sm font-medium">Envoyer</span>
                        </button>
                        <button onClick={() => { openEmailModal('relance', f); setMenuOpen(null); }} className="flex items-center gap-3 w-full px-4 py-3 hover:bg-orange-50 text-left border-b">
                          <Mail size={18} className="text-orange-500" strokeWidth={1.5} />
                          <span className="text-sm font-medium">Relancer</span>
                        </button>
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteItem('facture', f.id, f.numero); setMenuOpen(null); }} className="flex items-center gap-3 w-full px-4 py-3 hover:bg-red-50 text-left">
                          <Trash2 size={18} className="text-red-500" strokeWidth={1.5} />
                          <span className="text-sm font-medium">Supprimer</span>
                        </button>
                      </div>
                    </>
                  )}
                </button>
              ) : (
                <div className="grid grid-cols-4 gap-2">
                  <button onClick={() => { setEditItem(f); setModal('voirPdf'); }} className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-blue-50" title="Voir">
                    <Eye size={20} className="text-blue-500 mx-auto" strokeWidth={1.5} />
                  </button>
                  <button onClick={() => { 
                    setEditItem(f); 
                    setFormFacture({ 
                      clientId: f.clientId, 
                      date: f.date, 
                      echeance: f.echeance, 
                      tva: f.tva, 
                      template: f.template, 
                      articles: f.articles 
                    }); 
                    setModal('facture'); 
                  }} className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-purple-50" title="Modifier">
                    <Edit size={20} className="text-purple-500 mx-auto" strokeWidth={1.5} />
                  </button>
                  <button onClick={() => openEmailModal('envoi', f)} className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-green-50" title="Envoyer">
                    <Save size={20} className="text-green-500 mx-auto" strokeWidth={1.5} />
                  </button>
                  <button onClick={() => openEmailModal('relance', f)} className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-orange-50" title="Relancer">
                    <Mail size={20} className="text-orange-500 mx-auto" strokeWidth={1.5} />
                  </button>
                </div>
              )}
              <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteItem('facture', f.id, f.numero); }} className="w-full mt-2 p-2.5 bg-white border border-gray-200 rounded-lg hover:bg-red-50" title="Supprimer">
                <Trash2 size={18} className="text-red-500 mx-auto" strokeWidth={1.5} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}