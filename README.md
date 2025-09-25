# StreamFlix - Plateforme de Streaming

Une plateforme de streaming moderne inspirée de Netflix, développée avec HTML5, CSS3 et JavaScript ES6+.

## 🚀 Fonctionnalités

### 🎨 Design et Interface
- **Design moderne** inspiré de Netflix
- **Responsive design** mobile-first
- **Animations fluides** et micro-interactions
- **Système de thèmes** (sombre, clair, cinéma)
- **Navigation intelligente** avec header sticky

### 🎬 Contenu et Navigation
- **Hero section** avec vidéo de fond
- **Rangées horizontales** style Netflix
- **Aperçu au clic** avec informations détaillées
- **Système de recherche** avancé
- **Pages de détail** complètes
- **Navigation entre pages** fluide

### ⚡ Fonctionnalités Avancées
- **Chargement dynamique** du contenu
- **Gestion de la liste personnelle**
- **Système de notifications**
- **LocalStorage** pour la persistance
- **Animations CSS** avancées
- **Système de badges** (TOP 10, NETFLIX, etc.)

## 🛠️ Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles et animations
- **JavaScript ES6+** - Interactions
- **LocalStorage** - Persistance des données
- **CSS Grid & Flexbox** - Layouts modernes
- **CSS Variables** - Thèmes dynamiques

## 📁 Structure du Projet

```
Netflix-Project/
├── index.html                    # Redirection vers home.html
├── pages/                        # Pages HTML
│   ├── home.html                # Page d'accueil principale
│   ├── nouveautes.html          # Page nouveautés
│   ├── ma-liste.html            # Page ma liste
│   ├── movie-detail.html        # Page de détail
│   └── demo.html                # Page de démonstration
├── css/                         # Feuilles de style
│   ├── styles.css               # Styles principaux
│   ├── netflix-styles.css       # Styles spécifiques Netflix
│   ├── movie-detail.css         # Styles page détail
│   ├── nouveautes.css           # Styles page nouveautés
│   └── ma-liste.css             # Styles page ma liste
├── js/                          # Scripts JavaScript
│   ├── script.js                # JavaScript principal
│   ├── netflix-script.js        # Fonctionnalités Netflix
│   ├── movie-detail.js          # JavaScript page détail
│   ├── nouveautes.js            # JavaScript page nouveautés
│   ├── ma-liste.js              # JavaScript page ma liste
│   └── data.js                  # Base de données
├── assets/                      # Ressources statiques
├── images/                      # Images du projet
└── README.md                    # Documentation
```

## 🚀 Installation et Utilisation

1. **Cloner le projet**
   ```bash
   git clone [url-du-repo]
   cd Netflix-Project
   ```

2. **Lancer un serveur local**
   ```bash
   python3 -m http.server 8000
   ```

3. **Ouvrir dans le navigateur**
   ```
   http://localhost:8000
   ```

## 🎯 Pages Disponibles

- **`/`** - Redirection vers la page d'accueil
- **`/pages/home.html`** - Page d'accueil principale
- **`/pages/nouveautes.html`** - Page nouveautés
- **`/pages/ma-liste.html`** - Page ma liste
- **`/pages/movie-detail.html?id=X`** - Page de détail d'un film
- **`/pages/demo.html`** - Page de démonstration

## 🎨 Système de Thèmes

Le projet inclut 3 thèmes :
- **Sombre** (par défaut) - Interface Netflix
- **Clair** - Interface moderne
- **Cinéma** - Interface sépia

## 📱 Responsive Design

- **Mobile** : < 768px
- **Tablet** : 768px - 1024px
- **Desktop** : > 1024px

## 🔧 Personnalisation

### Modifier les couleurs
Éditez les variables CSS dans `css/styles.css` :
```css
:root {
  --primary-red: #e50914;
  --bg-primary: #141414;
  --text-primary: #ffffff;
}
```

### Ajouter du contenu
Modifiez le fichier `js/data.js` pour ajouter des films/séries.

## 📝 Commentaires du Code

Le code est entièrement commenté avec :
- **En-têtes de fichiers** avec description
- **Commentaires de sections** pour organiser le code
- **Commentaires de fonctions** expliquant leur rôle
- **Commentaires inline** pour les parties complexes

## 🎬 Fonctionnalités Netflix

- **Rangées horizontales** avec scroll fluide
- **Aperçu au clic** avec informations complètes
- **Badges dynamiques** (TOP 10, NETFLIX, REPRENDRE)
- **Barres de progression** pour les films en cours
- **Système de lancement** avec notifications
- **Gestion de la liste personnelle**

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

## 👥 Auteur

Développé par l'équipe StreamFlix.

---

**Note** : Ce projet est à des fins éducatives et de démonstration.