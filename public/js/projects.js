/*
 * CONTENU DES FENÊTRES « En savoir plus ».
 * Une rubrique vide ("" ou []) affiche « En cours de documentation ».
 *   type     : "professionnel", "personnel", "laboratoire" ou ""
 *   captures : [{ src: "assets/images/captures/nom.webp", legende: "Ce que montre l'image" }]
 * Exemple : etapes: ["Installation de ...", "Configuration de ..."],
 * N'indiquez que ce que vous avez réellement fait. Pas d'adresses IP ni d'identifiants.
 */
window.PROJECTS = {
  virtualisation: {
    type: "",
    contexte: "",
    objectifs: ["Mutualiser les ressources matérielles entre plusieurs machines virtuelles", "Isoler les services et segmenter les réseaux virtuels", "Faciliter l’administration et la reprise des environnements"],
    architecture: [],   // hyperviseur(s), serveurs, stockage, réseaux virtuels
    technologies: ["Proxmox VE", "Hyper-V", "Réseaux virtuels"],
    etapes: [], difficultes: [], resultats: [], captures: []
  },
  telephonie: {
    type: "professionnel",
    contexte: "Serveur de téléphonie IP mis en place au sein d’IKA SOLUTION.",
    objectifs: ["Mettre en place des communications voix sur le réseau IP", "Configurer les comptes SIP et le plan de numérotation", "Tester les appels et les fonctionnalités entre extensions"],
    architecture: [],   // serveur Asterisk, postes ou softphones, réseau
    technologies: ["Asterisk", "SIP", "Linphone", "Linux"],
    etapes: [], difficultes: [],
    resultats: ["Serveur de téléphonie IP Asterisk mis en place au sein d’IKA SOLUTION."],
    captures: []
  },
  videosurveillance: {
    type: "",
    contexte: "",
    objectifs: ["Centraliser les flux vidéo des caméras IP sur un serveur Linux", "Organiser l’enregistrement et la consultation des vidéos", "Sécuriser l’accès à l’interface de supervision"],
    architecture: [],   // serveur, nombre de caméras, stockage, réseau
    technologies: ["Shinobi", "Linux", "Caméras IP Hikvision"],
    etapes: [], difficultes: [], resultats: [], captures: []
  },
  serveurs: {
    type: "professionnel",
    contexte: "Interventions menées chez IKA SOLUTION (stage de perfectionnement), notamment pour la DGPN et l’APEC.",
    objectifs: ["Installer et configurer des serveurs fiables", "Gérer les utilisateurs, les droits et les services", "Assurer les mises à jour et la maintenance"],
    architecture: [],
    technologies: ["Ubuntu", "Debian", "Windows Server"],
    etapes: [], difficultes: [],
    resultats: ["Installation, configuration et déploiement de serveurs et de baie serveur au sein de la DGPN.", "Configuration et installation de serveurs pour le compte de l’APEC."],
    captures: []
  },
  reseaux: {
    type: "professionnel",
    contexte: "Interventions menées chez IKA SOLUTION (stage de perfectionnement), notamment pour SGI-IFI et la DGPN.",
    objectifs: ["Segmenter le réseau pour limiter la diffusion et les risques", "Assurer le routage et le filtrage entre les segments", "Diagnostiquer et résoudre les incidents réseau"],
    architecture: [],   // équipements, VLAN, pare-feu (sans adresses réelles)
    technologies: ["VLAN", "Routage", "Switching", "pfSense"],
    etapes: [], difficultes: [],
    resultats: ["Configuration et installation d’équipements réseau (switchs, points d’accès et pare-feu) pour le compte de SGI-IFI.", "Installation et déploiement de switchs au sein de la DGPN."],
    captures: []
  },
  cloud: {
    type: "",
    contexte: "",
    objectifs: ["Mettre en ligne des sites et des services accessibles", "Administrer des serveurs privés virtuels", "Sécuriser et maintenir les services hébergés"],
    architecture: [],
    technologies: ["VPS", "Hébergement web", "Docker", "PostgreSQL"],
    etapes: [], difficultes: [], resultats: [], captures: []
  }
};
