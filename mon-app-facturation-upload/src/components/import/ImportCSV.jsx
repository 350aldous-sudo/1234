import React from 'react';
import { Upload, Download } from 'lucide-react';

export default function ImportCSV({ importTab, setImportTab, downloadCSVTemplate, handleFileUpload, isMobile }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Importer des donnees</h2>
        <p className="text-gray-500 text-sm">Importez vos factures ou produits en masse via un fichier CSV</p>
      </div>
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        <button onClick={() => setImportTab('factures')} className={importTab === 'factures' ? 'px-4 py-2.5 border-b-2 border-blue-600 text-blue-600 font-medium' : 'px-4 py-2.5 text-gray-600 hover:text-gray-900'}>
          Factures
        </button>
        <button onClick={() => setImportTab('produits')} className={importTab === 'produits' ? 'px-4 py-2.5 border-b-2 border-blue-600 text-blue-600 font-medium' : 'px-4 py-2.5 text-gray-600 hover:text-gray-900'}>
          Produits
        </button>
      </div>
      <div onClick={() => document.getElementById('file-upload-import').click()} className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-8 md:p-12 text-center mb-6 hover:border-blue-400 cursor-pointer transition-colors">
        <input type="file" id="file-upload-import" accept=".csv" className="hidden" onChange={handleFileUpload} />
        <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-50 rounded-xl mx-auto mb-4 flex items-center justify-center">
          <Upload size={isMobile ? 28 : 32} className="text-blue-600" strokeWidth={1.5} />
        </div>
        <p className="text-base md:text-lg font-medium text-gray-900 mb-2">Importer des {importTab}</p>
        <p className="text-sm md:text-base text-gray-500 mb-4">Glissez-deposez votre fichier CSV ou cliquez pour parcourir</p>
        <button onClick={(e) => { e.stopPropagation(); document.getElementById('file-upload-import').click(); }} className="bg-white border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg hover:bg-gray-50 font-medium">
          Parcourir les fichiers
        </button>
        <p className="text-sm text-gray-500 mt-4">Formats acceptes: CSV</p>
        <p className="text-sm text-gray-500">Taille maximale: 10 MB</p>
      </div>
      {importTab === 'factures' ? (
        <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <h3 className="text-lg md:text-xl font-bold text-gray-900">Format du fichier CSV - Factures</h3>
            <button onClick={() => downloadCSVTemplate('factures')} className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 font-medium w-full md:w-auto justify-center">
              <Download size={18} strokeWidth={1.5} /> Télécharger modèle
            </button>
          </div>
          <div className="mb-4">
            <p className="font-bold text-gray-900 mb-2">Colonnes requises:</p>
            <ul className="space-y-2 text-sm md:text-base text-gray-700">
              <li>client - Nom du client</li>
              <li>email - Email du client</li>
              <li>date - Date emission (JJ/MM/AAAA)</li>
              <li>echeance - Date echeance (JJ/MM/AAAA)</li>
              <li>articles - Articles</li>
              <li>tva_option - TVA (HT, TTC, SANS)</li>
            </ul>
          </div>
          <div className="mb-4">
            <p className="font-bold text-gray-900 mb-2">Exemple:</p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono text-xs md:text-sm overflow-x-auto">
              client,email,date,echeance,articles,tva_option
              <br />TechSolutions,contact@tech.fr,15/01/2025,15/02/2025,art,TTC
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <h3 className="text-lg md:text-xl font-bold text-gray-900">Format du fichier CSV - Produits</h3>
            <button onClick={() => downloadCSVTemplate('produits')} className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 font-medium w-full md:w-auto justify-center">
              <Download size={18} strokeWidth={1.5} /> Télécharger modèle
            </button>
          </div>
          <div className="mb-4">
            <p className="font-bold text-gray-900 mb-2">Colonnes requises:</p>
            <ul className="space-y-2 text-sm md:text-base text-gray-700">
              <li>nom - Nom du produit</li>
              <li>categorie - Categorie</li>
              <li>prix - Prix unitaire</li>
            </ul>
          </div>
          <div className="mb-4">
            <p className="font-bold text-gray-900 mb-2">Exemple:</p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono text-xs md:text-sm overflow-x-auto">
              nom,categorie,prix
              <br />Consulting,Services,150.00
            </div>
          </div>
        </div>
      )}
    </div>
  );
}