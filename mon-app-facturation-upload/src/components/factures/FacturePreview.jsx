import React from 'react';
import { X, Edit } from 'lucide-react';

export default function FacturePreview({ modal, setModal, editItem, clients, params, statuts, calcTotal, downloadPDF, setFormFacture }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-auto p-4">
      <div className="bg-white rounded-xl w-full max-w-3xl max-h-screen overflow-auto">
        <div className="sticky top-0 bg-white border-b p-4 md:p-6 flex justify-between items-center rounded-t-xl">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900">Apercu PDF</h3>
          <button onClick={() => setModal('')} className="text-gray-600 hover:text-gray-900">
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>
        <div className="p-4 md:p-8">
          <div className="border border-gray-200 p-4 md:p-8 bg-gradient-to-br from-blue-50 to-white rounded-xl">
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6 md:mb-8">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-blue-600">{params.societe}</h1>
                <p className="text-xs md:text-sm mt-2 text-gray-700">{params.adresse}</p>
                <p className="text-xs md:text-sm text-gray-700">{params.tel}</p>
                <p className="text-xs md:text-sm text-gray-700">{params.email}</p>
                <p className="text-xs md:text-sm text-gray-700">SIRET: {params.siret}</p>
                {params.iban && (
                  <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200">
                    <p className="text-xs font-bold text-gray-900 mb-1">Coordonnées bancaires</p>
                    <p className="text-xs text-gray-700">{params.banque}</p>
                    <p className="text-xs text-gray-700">IBAN: {params.iban}</p>
                    <p className="text-xs text-gray-700">BIC: {params.bic}</p>
                  </div>
                )}
              </div>
              <div className="text-left md:text-right">
                <div className="inline-block px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-white mb-2 font-medium text-sm" style={{ backgroundColor: statuts.find(s => s.id === editItem.statutId) ? statuts.find(s => s.id === editItem.statutId).couleur : '#gray' }}>
                  {statuts.find(s => s.id === editItem.statutId) ? statuts.find(s => s.id === editItem.statutId).nom : 'Inconnu'}
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">FACTURE</h2>
                <p className="text-lg md:text-xl text-gray-700">{editItem.numero}</p>
              </div>
            </div>
            <div className="mb-6 md:mb-8 p-3 md:p-4 bg-gray-100 rounded-lg">
              <h3 className="font-bold mb-2 text-gray-900 text-sm md:text-base">Facturer a:</h3>
              <p className="font-bold text-gray-900 text-sm md:text-base">{clients.find(c => c.id === editItem.clientId) ? clients.find(c => c.id === editItem.clientId).nom : 'N/A'}</p>
              <p className="text-gray-700 text-xs md:text-sm">{clients.find(c => c.id === editItem.clientId) ? clients.find(c => c.id === editItem.clientId).email : ''}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6 md:mb-8">
              <div>
                <p className="text-xs md:text-sm text-gray-600">Date emission</p>
                <p className="font-bold text-gray-900 text-sm md:text-base">{editItem.date || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-600">Date echeance</p>
                <p className="font-bold text-gray-900 text-sm md:text-base">{editItem.echeance || 'N/A'}</p>
              </div>
            </div>
            <div className="overflow-x-auto mb-6 md:mb-8">
              <table className="w-full">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="p-2 md:p-3 text-left rounded-tl-lg text-xs md:text-sm">Description</th>
                    <th className="p-2 md:p-3 text-right text-xs md:text-sm">Qte</th>
                    <th className="p-2 md:p-3 text-right text-xs md:text-sm">Prix Unit.</th>
                    <th className="p-2 md:p-3 text-right rounded-tr-lg text-xs md:text-sm">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {editItem.articles.map((art, i) => (
                    <tr key={i} className="border-b border-gray-200">
                      <td className="p-2 md:p-3 text-gray-900 text-xs md:text-sm">{art.nom}</td>
                      <td className="p-2 md:p-3 text-right text-gray-900 text-xs md:text-sm">{art.quantite}</td>
                      <td className="p-2 md:p-3 text-right text-gray-900 text-xs md:text-sm">{art.prix.toFixed(2)} €</td>
                      <td className="p-2 md:p-3 text-right text-gray-900 text-xs md:text-sm">{(art.quantite * art.prix).toFixed(2)} €</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end">
              <div className="w-full md:w-64">
                {editItem.tva !== 'SANS' && (
                  <div>
                    <div className="flex justify-between py-2 text-gray-700 text-sm md:text-base">
                      <span>Sous-total HT</span>
                      <span>{calcTotal(editItem.articles, editItem.tva).ht.toFixed(2)} €</span>
                    </div>
                    <div className="flex justify-between py-2 text-gray-700 text-sm md:text-base">
                      <span>TVA (20%)</span>
                      <span>{calcTotal(editItem.articles, editItem.tva).tva.toFixed(2)} €</span>
                    </div>
                  </div>
                )}
                <div className="flex justify-between py-3 border-t-2 border-gray-300 font-bold text-base md:text-lg text-gray-900">
                  <span>{editItem.tva === 'SANS' ? 'Montant' : 'Total TTC'}</span>
                  <span>{calcTotal(editItem.articles, editItem.tva).ttc.toFixed(2)} €</span>
                </div>
              </div>
            </div>
            <div className="mt-6 md:mt-8 pt-4 border-t border-gray-200 text-xs md:text-sm text-gray-600 text-center">
              Merci de votre confiance | Paiement a reception
            </div>
          </div>
        </div>
        <div className="sticky bottom-0 bg-white border-t p-4 md:p-6 flex flex-col md:flex-row gap-3 rounded-b-xl">
          <button onClick={() => { 
            setFormFacture({ 
              clientId: editItem.clientId, 
              date: editItem.date, 
              echeance: editItem.echeance, 
              tva: editItem.tva, 
              template: editItem.template, 
              articles: editItem.articles 
            }); 
            setModal('facture'); 
          }} className="flex-1 bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 font-medium flex items-center justify-center gap-2">
            <Edit size={18} strokeWidth={1.5} />
            Modifier
          </button>
          <button onClick={() => downloadPDF(editItem)} className="flex-1 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-medium">
            Telecharger PDF
          </button>
          <button onClick={() => setModal('')} className="flex-1 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 font-medium">
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}