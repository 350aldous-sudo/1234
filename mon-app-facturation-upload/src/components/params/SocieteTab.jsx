import React from 'react';
import { Building, Save } from 'lucide-react';

export default function SocieteTab({ params, setParams, notify }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-6">
      <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-6">Informations Societe</h3>
      <div className="grid gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nom societe</label>
          <input type="text" value={params.societe} onChange={e => setParams({ ...params, societe: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input type="email" value={params.email} onChange={e => setParams({ ...params, email: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Telephone</label>
          <input type="text" value={params.tel} onChange={e => setParams({ ...params, tel: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
          <input type="text" value={params.adresse} onChange={e => setParams({ ...params, adresse: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">SIRET</label>
          <input type="text" value={params.siret} onChange={e => setParams({ ...params, siret: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" />
        </div>
        <div className="border-t pt-4 mt-4">
          <h4 className="text-md font-bold text-gray-900 mb-4">Coordonnées bancaires</h4>
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom de la banque</label>
              <input type="text" value={params.banque} onChange={e => setParams({ ...params, banque: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" placeholder="BNP Paribas" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">IBAN</label>
              <input type="text" value={params.iban} onChange={e => setParams({ ...params, iban: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" placeholder="FR76 1234 5678 9012 3456 7890 123" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">BIC / SWIFT</label>
              <input type="text" value={params.bic} onChange={e => setParams({ ...params, bic: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" placeholder="BNPAFRPPXXX" />
            </div>
          </div>
        </div>
        <div className="border-t pt-4 mt-4">
          <h4 className="text-md font-bold text-gray-900 mb-4">Mentions de paiement</h4>
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mention pied de page</label>
              <input type="text" value={params.mentionPaiement} onChange={e => setParams({ ...params, mentionPaiement: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" placeholder="Merci de votre confiance | Paiement a reception" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Conditions de paiement</label>
              <textarea value={params.conditionsPaiement} onChange={e => setParams({ ...params, conditionsPaiement: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg h-20" placeholder="Paiement par virement bancaire sous 30 jours"></textarea>
            </div>
          </div>
        </div>
        <button onClick={() => notify('Parametres sauvegardes')} className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 w-full md:w-fit flex items-center gap-2 font-medium justify-center">
          <Save size={18} strokeWidth={1.5} /> Sauvegarder
        </button>
      </div>
    </div>
  );
}