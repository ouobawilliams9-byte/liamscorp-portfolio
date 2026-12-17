# Portfolio LIAMSCORP — Ouoba Williams

Site statique (HTML, CSS, JavaScript). Aucune dépendance à installer, aucun build.

| Paramètre Netlify | Valeur |
|---|---|
| Commande de build | (vide) |
| Dossier de publication | `public` |

## Structure

    portfolio/
    ├── netlify.toml            configuration (déploiement via Git)
    ├── README.md               ce guide (non publié)
    └── public/                 le site mis en ligne
        ├── index.html          tous les textes
        ├── merci.html          confirmation si JavaScript est désactivé
        ├── 404.html
        ├── _headers            en-têtes de sécurité et cache
        ├── favicon.ico, robots.txt, sitemap.xml
        ├── css/style.css
        ├── js/config.js        VOS LIENS, CV ET PHOTO
        ├── js/projects.js      CONTENU DES PROJETS
        ├── js/script.js
        └── assets/             images, illustrations, icônes, polices

## Prévisualiser sur votre ordinateur

    cd public
    python -m http.server 8000      (ou "py -m http.server 8000" sous Windows)

Ouvrez http://localhost:8000. Un double-clic sur index.html n'affiche pas les icônes.
Le formulaire ne fonctionne qu'une fois le site sur Netlify.

## Modifier vos informations

| Quoi | Fichier |
|---|---|
| Email, LinkedIn, GitHub, lien du certificat, CV, photo | `public/js/config.js` |
| Contenu des fenêtres projets et captures d'écran | `public/js/projects.js` |
| Textes, expériences, formations | `public/index.html` |

- Captures : déposez-les dans `public/assets/images/captures/`, puis déclarez-les dans `projects.js`.
- CV : remplacez `public/assets/cv-ouoba-williams.pdf` (même nom). Il contient votre téléphone
  et il est téléchargeable par tous.
- Vérifiez que vous avez l'autorisation de citer les organisations clientes.

## Marque et services

- Textes de la section « Services » : `public/index.html`, bloc `<section id="services">`.
- Logo : symbole en SVG dans `index.html` (classe `mark`) et `assets/icons/favicon.svg`.

## Publier sur Netlify

### Méthode A : glisser-déposer (la plus simple)

1. Créez un compte sur https://app.netlify.com
2. Ouvrez https://app.netlify.com/drop
3. Glissez le dossier **`public`** (et non `portfolio`) dans la page.
4. Notez l'adresse attribuée, par exemple `nom-du-site.netlify.app`.

Pour mettre à jour : onglet **Deploys** du site, puis glissez à nouveau le dossier `public`.

### Méthode B : GitHub (mise à jour automatique)

1. Créez un dépôt et envoyez-y le contenu du dossier `portfolio`.
2. Netlify : **Add new project > Import an existing project > GitHub**.
3. Choisissez le dépôt ; `netlify.toml` règle le dossier de publication. Cliquez sur **Deploy**.

## Activer le formulaire de contact (obligatoire)

1. Dans Netlify, ouvrez votre site, puis **Forms** et cliquez sur **Enable form detection**.
2. **Redéployez le site** (la détection ne s'applique qu'aux déploiements suivants).
3. Le formulaire `contact` doit apparaître dans **Forms**.
4. **Forms > Submission notifications** : ajoutez une notification par email.
   Une adresse extérieure à votre équipe Netlify doit cliquer sur l'email de confirmation.
5. Envoyez un message de test depuis le site en ligne ; vérifiez Forms et votre boîte (spams compris).

## Connecter liamscorp.com.bf

1. Netlify : **Domain management > Add a domain** (ajouter un domaine que vous possédez),
   saisissez `liamscorp.com.bf`. Netlify ajoute aussi `www`. Choisissez le domaine sans www
   comme domaine principal.
2. Chez le gestionnaire DNS de votre domaine (votre registrar ou hébergeur), créez :

| Type | Nom | Valeur |
|---|---|---|
| ALIAS, ANAME ou CNAME aplati (si proposé) | `@` | `apex-loadbalancer.netlify.com` |
| sinon : A | `@` | `75.2.60.5` |
| CNAME | `www` | `nom-du-site.netlify.app` |

   Si l'interface Netlify (« Pending DNS verification ») affiche d'autres valeurs, suivez-les.
3. Supprimez les anciens enregistrements A, AAAA ou CNAME sur `@` et `www`.
   **Ne touchez pas aux enregistrements MX et TXT** (vos emails).
4. Attendez la propagation (jusqu'à 24 h), puis vérifiez le certificat dans
   **Domain management > HTTPS**.

Documentation : https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/
et https://docs.netlify.com/manage/forms/setup/

## Vérifications après mise en ligne

- [ ] Dates, missions et noms de clients vérifiés
- [ ] CV téléchargeable, liens LinkedIn et GitHub corrects
- [ ] Message de test reçu
- [ ] https://liamscorp.com.bf et https://www.liamscorp.com.bf s'ouvrent
- [ ] Aperçu de partage correct (https://www.linkedin.com/post-inspector/)

## Crédits

Icônes Lucide (ISC). Polices Inter, Space Grotesk et JetBrains Mono (SIL Open Font License).
