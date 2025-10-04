import React from 'react';
import { FileText, Save } from 'lucide-react';

export default function FacturationTab({ params, setParams, notify }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-6">
      <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Numerotation des factures</h3>
      <p className="text-sm text-gray-500 mb-6">Configurez le format de numerotation automatique</p>
      <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Prefixe</label>
          <input type="text" value={params.prefixe} onChange={e => setParams({ ...params, prefixe: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg" />
          <p className="text-xs text-gray-500 mt-1">Ex: INV, FAC, FACT</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Prochain numero</label>
          <input type="number" value={params.prochainNum} onChange={e => setParams({ ...params, prochainNum: Number(e.target.value) })} className="w-full p-3 border border-gray-200 rounded-lg" />
          <p className="text-xs text-gray-500 mt-1">Le numero sera incremente automatiquement</p>
        </div>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-600 mb-1">Apercu:</p>
        <p className="text-lg md:text-xl font-mono font-bold text-gray-900">
          {params.prefixe}-2025-{String(params.prochainNum).padStart(3, '0')}
        </p>
      </div>
      <button onClick={() => notify('Parametres sauvegardes')} className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 flex items-center gap-2 font-medium w-full md:w-auto justify-center">
        <Save size={18} strokeWidth={1.5} /> Sauvegarder
      </button>
    </div>
  );
}