import React from 'react';
import { Users, Plus, Edit, Trash2 } from 'lucide-react';

export default function ClientList({ clients, setClients, setPage, deleteItem, setEditItem, setFormClient, setModal }) {
  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Clients</h2>
          <p className="text-gray-500 text-sm">Gerez vos clients</p>
        </div>
        <button onClick={() => { setEditItem(null); setFormClient({ nom: '', contact: '', email: '', tel: '', adresse: '' }); setModal('client'); }} className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2.5 rounded-lg hover:bg-blue-600 font-medium w-full md:w-auto justify-center">
          <Plus size={20} strokeWidth={1.5} /> Nouveau Client
        </button>
      </div>
      <div className="grid gap-3">
        {clients.map(c => (
          <div key={c.id} className="bg-white border border-gray-200 rounded-xl p-4 md:p-5">
            <div className="flex justify-between items-start">
              <div className="flex-1 min-w-0">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1 truncate">{c.nom}</h3>
                <p className="text-sm text-gray-600 mb-0.5 truncate">{c.contact}</p>
                <p className="text-sm text-gray-500 mb-0.5 truncate">{c.email}</p>
                <p className="text-sm text-gray-500 mb-0.5">{c.tel}</p>
                <p className="text-sm text-gray-500 truncate">{c.adresse}</p>
              </div>
              <div className="flex gap-2 ml-2">
                <button onClick={() => { setEditItem(c); setFormClient(c); setModal('client'); }} className="p-2 hover:bg-gray-50 rounded-lg">
                  <Edit size={18} className="text-gray-500" strokeWidth={1.5} />
                </button>
                <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteItem('client', c.id, c.nom); }} className="p-2 hover:bg-red-50 rounded-lg">
                  <Trash2 size={18} className="text-red-500" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}