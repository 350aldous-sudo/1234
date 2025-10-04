import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Notification from './components/shared/Notification';
import Dashboard from './components/dashboard/Dashboard';
import ClientList from './components/clients/ClientList';
import ClientModal from './components/clients/ClientModal';
import ProduitList from './components/produits/ProduitList';
import ProduitModal from './components/produits/ProduitModal';
import FactureList from './components/factures/FactureList';
import FactureModal from './components/factures/FactureModal';
import FacturePreview from './components/factures/FacturePreview';
import ImportCSV from './components/import/ImportCSV';
import SocieteTab from './components/params/SocieteTab';
import FacturationTab from './components/params/FacturationTab';
import ApiKeysTab from './components/params/ApiKeysTab';
import { useFacturation } from './hooks/useFacturation';

function App() {
  const [page, setPage] = useState('dashboard');
  const [theme, setTheme] = useState('light');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [paramsTab, setParamsTab] = useState('societe');
  const [importTab, setImportTab] = useState('factures');
  
  const {
    clients, setClients, produits, setProduits, factures, setFactures,
    params, setParams, apiKeys, setApiKeys, statuts, setStatuts,
    formClient, setFormClient, formProduit, setFormProduit, formFacture, setFormFacture,
    modal, setModal, editItem, setEditItem, notif, setNotif,
    deleteConfirm, setDeleteConfirm, emailModal, setEmailModal,
    emailMessage, setEmailMessage, defaultMessages, setDefaultMessages,
    menuOpen, setMenuOpen, showKey, setShowKey,
    searchTerm, setSearchTerm, filterStatut, setFilterStatut,
    notify, addClient, addProduit, addFacture, deleteItem, confirmDelete,
    openEmailModal, sendEmail, saveDefaultMessage, resetDefaultMessage,
    generateApiKey, toggleKeyVisibility, copyToClipboard, deleteApiKey,
    calcTotal, downloadPDF, downloadCSVTemplate, handleFileUpload,
    totalRevenu, filteredFactures
  } = useFacturation();

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const renderPage = () => {
    switch(page) {
      case 'dashboard': return <Dashboard {...{factures, clients, produits, totalRevenu, setPage}} />;
      case 'clients': return <ClientList {...{clients, setClients, setPage, deleteItem, setEditItem, setFormClient, setModal}} />;
      case 'produits': return <ProduitList {...{produits, setProduits, setPage, deleteItem, setEditItem, setFormProduit, setModal}} />;
      case 'factures': return <FactureList {...{factures, clients, statuts, filteredFactures, searchTerm, setSearchTerm, filterStatut, setFilterStatut, calcTotal, setPage, deleteItem, setEditItem, setFormFacture, setModal, setMenuOpen, menuOpen, isMobile, openEmailModal}} />;
      case 'import': return <ImportCSV {...{importTab, setImportTab, downloadCSVTemplate, handleFileUpload, isMobile}} />;
      case 'params': 
        switch(paramsTab) {
          case 'societe': return <SocieteTab {...{params, setParams, notify}} />;
          case 'facturation': return <FacturationTab {...{params, setParams, notify}} />;
          case 'api': return <ApiKeysTab {...{apiKeys, setApiKeys, showKey, setShowKey, copyToClipboard, deleteApiKey, generateApiKey, notify}} />;
          default: return <SocieteTab {...{params, setParams, notify}} />;
        }
      default: return <Dashboard {...{factures, clients, produits, totalRevenu, setPage}} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex">
      <Sidebar page={page} setPage={setPage} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} isMobile={isMobile} />
      <div className="flex-1 overflow-auto">
        <Header page={page} setPage={setPage} theme={theme} setTheme={setTheme} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} isMobile={isMobile} />
        <div className="p-4 md:p-6">
          {renderPage()}
        </div>
      </div>
      
      {modal === 'client' && <ClientModal {...{modal, setModal, editItem, formClient, setFormClient, addClient, notify, isMobile}} />}
      {modal === 'produit' && <ProduitModal {...{modal, setModal, editItem, formProduit, setFormProduit, addProduit, notify, isMobile}} />}
      {modal === 'facture' && <FactureModal {...{modal, setModal, formFacture, setFormFacture, clients, produits, calcTotal, addFacture, notify}} />}
      {modal === 'voirPdf' && editItem && <FacturePreview {...{modal, setModal, editItem, clients, params, statuts, calcTotal, downloadPDF, setFormFacture, setModal}} />}
      
      {/* Modals de confirmation et email */}
      {deleteConfirm.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <Trash2 size={24} className="text-red-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Confirmer la suppression</h3>
            </div>
            <p className="text-gray-700 mb-2">
              Êtes-vous sûr de vouloir supprimer {deleteConfirm.type === 'client' ? 'le client' : deleteConfirm.type === 'produit' ? 'le produit' : 'la facture'} <strong>{deleteConfirm.nom}</strong> ?
            </p>
            <p className="text-red-600 text-sm mb-6">Cette action est irréversible.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm({ show: false, type: '', id: '', nom: '' })} className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
                Annuler
              </button>
              <button onClick={confirmDelete} className="flex-1 px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium">
                Supprimer définitivement
              </button>
            </div>
          </div>
        </div>
      )}
      
      {emailModal.show && emailModal.facture && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-auto p-4">
          <div className="bg-white rounded-xl w-full max-w-4xl max-h-screen overflow-auto">
            <div className="sticky top-0 bg-white border-b p-4 md:p-6 flex justify-between items-center rounded-t-xl">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                {emailModal.type === 'envoi' ? 'Envoyer la facture' : 'Relancer le client'}
              </h3>
              <button onClick={() => setEmailModal({ show: false, type: '', facture: null })} className="text-gray-600 hover:text-gray-900">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>
            <div className="p-4 md:p-6 grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Aperçu de la facture</h4>
                <div className="border border-gray-200 p-4 bg-gradient-to-br from-blue-50 to-white rounded-xl max-h-96 overflow-y-auto">
                  <div className="mb-4">
                    <h1 className="text-xl font-bold text-blue-600">{params.societe}</h1>
                    <p className="text-xs text-gray-700 mt-1">{params.email}</p>
                  </div>
                  <div className="mb-4 p-3 bg-gray-100 rounded-lg">
                    <p className="font-bold text-gray-900 text-sm">
                      {clients.find(c => c.id === emailModal.facture.clientId)?.nom || 'N/A'}
                    </p>
                    <p className="text-xs text-gray-700">
                      {clients.find(c => c.id === emailModal.facture.clientId)?.email || ''}
                    </p>
                  </div>
                  <div className="mb-3">
                    <p className="text-xs text-gray-600">Facture</p>
                    <p className="font-bold text-gray-900">{emailModal.facture.numero}</p>
                  </div>
                  <div className="mb-3">
                    <p className="text-xs text-gray-600">Montant TTC</p>
                    <p className="font-bold text-lg text-gray-900">
                      {calcTotal(emailModal.facture.articles, emailModal.facture.tva).ttc.toFixed(2)} €
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <div className="mb-4">
                  <label className="block font-bold text-gray-900 mb-2">Message d'accompagnement</label>
                  <textarea 
                    value={emailMessage} 
                    onChange={e => setEmailMessage(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg h-48"
                    placeholder="Votre message..."
                  />
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <button onClick={() => setEmailMessage(defaultMessages[emailModal.type])} className="text-sm px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Message par défaut
                  </button>
                  <button onClick={() => saveDefaultMessage(emailModal.type)} className="text-sm px-3 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    Sauvegarder comme défaut
                  </button>
                  <button onClick={() => resetDefaultMessage(emailModal.type)} className="text-sm px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Réinitialiser
                  </button>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-600 mb-2">Destinataire:</p>
                  <p className="font-medium text-gray-900">
                    {clients.find(c => c.id === emailModal.facture.clientId)?.email || 'Email non défini'}
                  </p>
                </div>
                <button onClick={sendEmail} className="w-full bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-medium flex items-center justify-center gap-2">
                  <Mail size={20} strokeWidth={1.5} />
                  {emailModal.type === 'envoi' ? 'Envoyer maintenant' : 'Envoyer la relance'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <Notification notif={notif} />
    </div>
  );
}

export default App;