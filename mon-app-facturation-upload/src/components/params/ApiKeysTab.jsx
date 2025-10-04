import React from 'react';
import { Key, Plus, Eye, EyeOff, Copy, Trash2 } from 'lucide-react';

export default function ApiKeysTab({ apiKeys, setApiKeys, showKey, setShowKey, copyToClipboard, deleteApiKey, generateApiKey, notify }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Clés API</h3>
          <p className="text-sm text-gray-500">Gérez vos clés d'API pour l'intégration avec des services externes (LLM, automatisation)</p>
        </div>
        <button onClick={generateApiKey} className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2.5 rounded-lg hover:bg-blue-600 font-medium w-full md:w-auto justify-center">
          <Plus size={18} strokeWidth={1.5} /> Générer une clé
        </button>
      </div>
      {apiKeys.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <Key size={48} className="mx-auto mb-4 text-gray-400" strokeWidth={1.5} />
          <p className="text-gray-600 mb-4">Aucune clé API configurée</p>
          <button onClick={generateApiKey} className="text-blue-600 hover:text-blue-700 font-medium">
            Générer votre première clé
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {apiKeys.map(apiKey => (
            <div key={apiKey.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex flex-col md:flex-row md:items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Key size={16} className="text-gray-400" strokeWidth={1.5} />
                    <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                      {showKey[apiKey.id] ? apiKey.key : apiKey.key.substring(0, 10) + '••••••••••••••'}
                    </code>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                    <span>Créée le {apiKey.created}</span>
                    <span>Dernière utilisation: {apiKey.lastUsed}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => toggleKeyVisibility(apiKey.id)}
                    className="p-2 hover:bg-gray-200 rounded-lg"
                    title={showKey[apiKey.id] ? 'Masquer' : 'Afficher'}
                  >
                    {showKey[apiKey.id] ? 
                      <EyeOff size={18} className="text-gray-500" strokeWidth={1.5} /> : 
                      <Eye size={18} className="text-gray-500" strokeWidth={1.5} />
                    }
                  </button>
                  <button 
                    onClick={() => copyToClipboard(apiKey.key)}
                    className="p-2 hover:bg-gray-200 rounded-lg"
                    title="Copier"
                  >
                    <Copy size={18} className="text-gray-500" strokeWidth={1.5} />
                  </button>
                  <button 
                    onClick={() => deleteApiKey(apiKey.id)}
                    className="p-2 hover:bg-red-50 rounded-lg"
                    title="Supprimer"
                  >
                    <Trash2 size={18} className="text-red-500" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
          <Key size={16} strokeWidth={1.5} />
          Usage des clés API
        </h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Intégration avec des LLM (ChatGPT, Claude, etc.)</li>
          <li>• Automatisation de la création de factures</li>
          <li>• Synchronisation avec des services externes</li>
          <li>• Webhooks et notifications personnalisées</li>
        </ul>
        <p className="text-xs text-blue-700 mt-3">
          ⚠️ Gardez vos clés secrètes. Ne les partagez jamais publiquement.
        </p>
      </div>
    </div>
  );
}