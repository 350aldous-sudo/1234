import { useState, useMemo } from 'react';

export function useFacturation() {
  const [clients, setClients] = useState([
    { id: '1', nom: 'TechSolutions', contact: 'Jean Dupont', email: '350aldous@gmail.com', tel: '0123456789', adresse: 'Paris' },
    { id: '2', nom: 'Boulangerie Dupont', contact: 'Marie Dupont', email: '350aldous@gmail.com', tel: '0123456789', adresse: 'Lyon' },
    { id: '3', nom: 'Librairie Martin', contact: 'Paul Martin', email: '350aldous@gmail.com', tel: '', adresse: 'Marseille' }
  ]);
  
  const [produits, setProduits] = useState([
    { id: '1', nom: 'Heure de consulting', categorie: 'Service', prix: 150 },
    { id: '2', nom: 'Licence logiciel', categorie: 'Logiciel', prix: 299 },
    { id: '3', nom: 'Support technique (mois)', categorie: 'Service', prix: 99 },
    { id: '4', nom: 'Design logo', categorie: 'Création', prix: 450 },
    { id: '5', nom: 'Hébergement web', categorie: 'Service', prix: 15 }
  ]);
  
  const [statuts, setStatuts] = useState([
    { id: '1', nom: 'Envoyé', couleur: '#3b82f6' },
    { id: '2', nom: 'Relancer', couleur: '#f59e0b' },
    { id: '3', nom: 'Payé', couleur: '#10b981' }
  ]);
  
  const [factures, setFactures] = useState([
    { id: '1', numero: 'INV-2025-001', clientId: '1', date: '2025-01-15', echeance: '2025-02-15', 
      articles: [{ nom: 'Heure de consulting', quantite: 8, prix: 150 }], tva: 'TTC', statutId: '1', template: 'modern' },
    { id: '2', numero: 'INV-2025-002', clientId: '2', date: '2025-01-20', echeance: '2025-02-20',
      articles: [{ nom: 'Support technique (mois)', quantite: 1, prix: 80 }], tva: 'HT', statutId: '2', template: 'classic' },
    { id: '3', numero: 'INV-2025-003', clientId: '3', date: '2025-01-25', echeance: '2025-02-25',
      articles: [{ nom: 'Design logo', quantite: 1, prix: 250 }], tva: 'SANS', statutId: '3', template: 'modern' }
  ]);
  
  const [params, setParams] = useState({
    societe: 'FacturePro SAS',
    email: 'contact@facturepro.fr',
    tel: '0102030405',
    adresse: '10 rue de la Facture, 75001 Paris',
    siret: '123 456 789 00012',
    prefixe: 'INV',
    prochainNum: 4,
    iban: 'FR76 1234 5678 9012 3456 7890 123',
    bic: 'BNPAFRPPXXX',
    banque: 'BNP Paribas',
    mentionPaiement: 'Merci de votre confiance | Paiement a reception',
    conditionsPaiement: 'Paiement par virement bancaire sous 30 jours'
  });
  
  const [apiKeys, setApiKeys] = useState([
    { id: '1', key: 'fp_test_1a2b3c4d5e6f7g8h9i0j', created: '2025-01-15', lastUsed: '2025-01-20' }
  ]);
  
  const [formFacture, setFormFacture] = useState({
    clientId: '', 
    date: new Date().toISOString().split('T')[0], 
    echeance: new Date().toISOString().split('T')[0], 
    tva: 'TTC', 
    template: 'modern',
    articles: [{ nom: '', quantite: 1, prix: 0 }]
  });
  
  const [formClient, setFormClient] = useState({ nom: '', contact: '', email: '', tel: '', adresse: '' });
  const [formProduit, setFormProduit] = useState({ nom: '', categorie: '', prix: 0 });
  
  const [notif, setNotif] = useState('');
  const [modal, setModal] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatut, setFilterStatut] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, type: '', id: '', nom: '' });
  const [emailModal, setEmailModal] = useState({ show: false, type: '', facture: null });
  const [emailMessage, setEmailMessage] = useState('');
  const [menuOpen, setMenuOpen] = useState(null);
  const [showKey, setShowKey] = useState({});
  
  const [defaultMessages, setDefaultMessages] = useState({
    envoi: `Bonjour,
Veuillez trouver ci-joint votre facture.
Cordialement,
${params.societe}`,
    relance: `Bonjour,
Nous vous relançons concernant la facture ci-jointe dont l'échéance est dépassée.
Merci de régulariser votre situation.
Cordialement,
${params.societe}`
  });

  const notify = (msg) => { 
    setNotif(msg); 
    setTimeout(() => setNotif(''), 3000); 
  };

  const calcTotal = (articles, tva) => {
    const ht = articles.reduce((sum, a) => sum + a.quantite * a.prix, 0);
    if (tva === 'HT') return { ht, tva: ht * 0.2, ttc: ht * 1.2 };
    if (tva === 'TTC') return { ht: ht / 1.2, tva: ht - ht / 1.2, ttc: ht };
    return { ht, tva: 0, ttc: ht };
  };

  const filteredFactures = useMemo(() => {
    return factures.filter(f => {
      const client = clients.find(c => c.id === f.clientId);
      const matchSearch = !searchTerm || f.numero.includes(searchTerm) || (client && client.nom.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchStatut = !filterStatut || f.statutId === filterStatut;
      return matchSearch && matchStatut;
    });
  }, [factures, searchTerm, filterStatut, clients]);

  const totalRevenu = factures.reduce((sum, f) => sum + calcTotal(f.articles, f.tva).ttc, 0);

  const downloadCSVTemplate = (type) => {
    let content = '';
    if (type === 'factures') {
      content = 'client,email,date,echeance,articles,tva_option\nTechSolutions,contact@tech.fr,15/01/2025,15/02/2025,art,TTC';
    } else {
      content = 'nom,categorie,prix\nConsulting,Services,150.00';
    }
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `modele_${type}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify('Modèle téléchargé');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const txt = evt.target.result;
      const lignes = txt.split('\n').filter(l => l.trim());
      if (lignes.length < 2) {
        notify('Fichier vide');
        return;
      }
      if (importTab === 'factures') {
        let nb = 0;
        const nClients = [...clients];
        const nFactures = [...factures];
        for (let i = 1; i < lignes.length; i++) {
          const cols = lignes[i].split(',');
          const cnom = cols[0] ? cols[0].trim() : '';
          const cemail = cols[1] ? cols[1].trim() : '';
          const cdate = cols[2] ? cols[2].trim() : '';
          const cech = cols[3] ? cols[3].trim() : '';
          const ctva = cols[5] ? cols[5].trim() : 'TTC';
          if (!cnom) continue;
          let cid = '';
          const exist = nClients.find(c => c.nom.toLowerCase() === cnom.toLowerCase());
          if (exist) {
            cid = exist.id;
          } else {
            const nid = 'c' + Date.now() + i;
            nClients.push({ id: nid, nom: cnom, email: cemail, tel: '', adresse: '' });
            cid = nid;
          }
          nFactures.push({
            id: 'f' + Date.now() + i,
            numero: params.prefixe + '-2025-' + String(params.prochainNum + nb).padStart(3, '0'),
            clientId: cid,
            date: cdate,
            echeance: cech,
            articles: [{ nom: 'Article importe', quantite: 1, prix: 100 }],
            tva: ctva,
            statutId: '1',
            template: 'modern'
          });
          nb++;
        }
        setClients(nClients);
        setFactures(nFactures);
        setParams({ ...params, prochainNum: params.prochainNum + nb });
        notify(nb + ' factures importees');
        setPage('factures');
      } else {
        let nb = 0;
        const nProduits = [...produits];
        for (let i = 1; i < lignes.length; i++) {
          const cols = lignes[i].split(',');
          const pnom = cols[0] ? cols[0].trim() : '';
          const pcat = cols[1] ? cols[1].trim() : 'General';
          const pprix = cols[2] ? parseFloat(cols[2].trim()) : 0;
          if (!pnom) continue;
          nProduits.push({ id: 'p' + Date.now() + i, nom: pnom, categorie: pcat, prix: pprix });
          nb++;
        }
        setProduits(nProduits);
        notify(nb + ' produits importes');
        setPage('produits');
      }
    };
    reader.readAsText(file);
  };

  const addClient = () => {
    if (!formClient.nom) return;
    setClients([...clients, { ...formClient, id: Date.now().toString() }]);
    notify('Client ajouté');
    setModal('');
    setFormClient({ nom: '', contact: '', email: '', tel: '', adresse: '' });
  };

  const addProduit = () => {
    if (!formProduit.nom) return;
    setProduits([...produits, { ...formProduit, id: Date.now().toString() }]);
    notify('Produit ajouté');
    setModal('');
    setFormProduit({ nom: '', categorie: '', prix: 0 });
  };

  const addFacture = () => {
    if (!formFacture.clientId) return;
    const newFacture = {
      id: Date.now().toString(),
      numero: params.prefixe + '-2025-' + String(params.prochainNum).padStart(3, '0'),
      ...formFacture,
      statutId: '1'
    };
    setFactures([...factures, newFacture]);
    setParams({ ...params, prochainNum: params.prochainNum + 1 });
    notify('Facture créée');
    setModal('');
    const aujourdhui = new Date().toISOString().split('T')[0];
    setFormFacture({ 
      clientId: '', 
      date: aujourdhui, 
      echeance: aujourdhui, 
      tva: 'TTC', 
      template: 'modern', 
      articles: [{ nom: '', quantite: 1, prix: 0 }] 
    });
  };

  const deleteItem = (type, id, nom = '') => {
    setDeleteConfirm({ show: true, type, id, nom });
  };

  const confirmDelete = () => {
    const { type, id } = deleteConfirm;
    if (type === 'client') setClients(clients.filter(c => c.id !== id));
    if (type === 'produit') setProduits(produits.filter(p => p.id !== id));
    if (type === 'facture') setFactures(factures.filter(f => f.id !== id));
    notify('Élément supprimé avec succès');
    setDeleteConfirm({ show: false, type: '', id: '', nom: '' });
  };

  const openEmailModal = (type, facture) => {
    setEmailModal({ show: true, type, facture });
    setEmailMessage(defaultMessages[type]);
  };

  const sendEmail = () => {
    const { type, facture } = emailModal;
    const client = clients.find(c => c.id === facture.clientId);
    notify(`Email ${type === 'envoi' ? 'envoyé' : 'de relance envoyé'} à ${client ? client.email : 'client'}`);
    setEmailModal({ show: false, type: '', facture: null });
  };

  const saveDefaultMessage = (type) => {
    setDefaultMessages({ ...defaultMessages, [type]: emailMessage });
    notify('Message par défaut sauvegardé');
  };

  const resetDefaultMessage = (type) => {
    const defaultMsg = type === 'envoi' 
      ? `Bonjour,
Veuillez trouver ci-joint votre facture.
Cordialement,
${params.societe}`
      : `Bonjour,
Nous vous relançons concernant la facture ci-jointe dont l'échéance est dépassée.
Merci de régulariser votre situation.
Cordialement,
${params.societe}`;
    setDefaultMessages({ ...defaultMessages, [type]: defaultMsg });
    setEmailMessage(defaultMsg);
    notify('Message par défaut réinitialisé');
  };

  const generateApiKey = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let key = 'fp_';
    for (let i = 0; i < 24; i++) {
      key += chars[Math.floor(Math.random() * chars.length)];
    }
    const newKey = {
      id: Date.now().toString(),
      key: key,
      created: new Date().toISOString().split('T')[0],
      lastUsed: '-'
    };
    setApiKeys([...apiKeys, newKey]);
    notify('Clé API générée avec succès');
  };

  const toggleKeyVisibility = (id) => {
    setShowKey({ ...showKey, [id]: !showKey[id] });
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    notify('Clé copiée dans le presse-papier');
  };

  const deleteApiKey = (id) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
    notify('Clé API supprimée');
  };

  const downloadPDF = (facture) => {
    const client = clients.find(c => c.id === facture.clientId);
    const total = calcTotal(facture.articles, facture.tva);
    notify('Facture ' + facture.numero + ' enregistrée - Total: ' + total.ttc.toFixed(2) + ' €');
  };

  return {
    // États
    clients, setClients, produits, setProduits, factures, setFactures,
    params, setParams, apiKeys, setApiKeys, statuts, setStatuts,
    formClient, setFormClient, formProduit, setFormProduit, formFacture, setFormFacture,
    modal, setModal, editItem, setEditItem, notif, setNotif,
    deleteConfirm, setDeleteConfirm, emailModal, setEmailModal,
    emailMessage, setEmailMessage, defaultMessages, setDefaultMessages,
    menuOpen, setMenuOpen, showKey, setShowKey,
    searchTerm, setSearchTerm, filterStatut, setFilterStatut,
    
    // Fonctions
    notify, addClient, addProduit, addFacture, deleteItem, confirmDelete,
    openEmailModal, sendEmail, saveDefaultMessage, resetDefaultMessage,
    generateApiKey, toggleKeyVisibility, copyToClipboard, deleteApiKey,
    calcTotal, downloadPDF, downloadCSVTemplate, handleFileUpload,
    
    // Valeurs calculées
    totalRevenu, filteredFactures
  };
}