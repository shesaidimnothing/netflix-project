# Guide du Développeur - StreamFlix

## 📁 Structure des Dossiers

### `/pages/` - Pages HTML
- **`home.html`** - Page d'accueil principale avec rangées Netflix
- **`nouveautes.html`** - Page des nouveautés avec filtres
- **`ma-liste.html`** - Page de gestion de la liste personnelle
- **`movie-detail.html`** - Page de détail d'un film/série
- **`demo.html`** - Page de démonstration des fonctionnalités

### `/css/` - Feuilles de Style
- **`styles.css`** - Styles principaux et variables CSS
- **`netflix-styles.css`** - Styles spécifiques pour l'interface Netflix
- **`movie-detail.css`** - Styles pour la page de détail
- **`nouveautes.css`** - Styles pour la page nouveautés
- **`ma-liste.css`** - Styles pour la page ma liste

### `/js/` - Scripts JavaScript
- **`script.js`** - JavaScript principal (thèmes, navigation, etc.)
- **`netflix-script.js`** - Fonctionnalités spécifiques Netflix
- **`movie-detail.js`** - Gestion de la page de détail
- **`nouveautes.js`** - Gestion de la page nouveautés
- **`ma-liste.js`** - Gestion de la page ma liste
- **`data.js`** - Base de données des films/séries

## 🔧 Fonctionnalités Principales

### Système de Thèmes
```javascript
// Dans script.js
function switchTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('streamflix-theme', theme);
}
```

### Aperçu au Clic
```javascript
// Dans netflix-script.js
function showMoviePreview(movie) {
    // Affiche l'aperçu détaillé au clic sur une carte
    // Inclut titre, description, genres, boutons d'action
}
```

### Gestion de Ma Liste
```javascript
// Dans ma-liste.js
function addToMyList(movieId) {
    const myList = JSON.parse(localStorage.getItem('streamflix-my-list') || '[]');
    if (!myList.includes(movieId)) {
        myList.push(movieId);
        localStorage.setItem('streamflix-my-list', JSON.stringify(myList));
    }
}
```

## 🎨 Variables CSS

### Couleurs Principales
```css
:root {
  --primary-red: #e50914;        /* Rouge Netflix */
  --bg-primary: #141414;         /* Fond principal */
  --text-primary: #ffffff;       /* Texte principal */
  --text-secondary: #b3b3b3;     /* Texte secondaire */
  --accent-gold: #ffd700;        /* Or pour les notes */
}
```

### Espacements
```css
:root {
  --spacing-xs: 0.25rem;         /* 4px */
  --spacing-sm: 0.5rem;          /* 8px */
  --spacing-md: 1rem;            /* 16px */
  --spacing-lg: 1.5rem;          /* 24px */
  --spacing-xl: 2rem;            /* 32px */
  --spacing-2xl: 3rem;           /* 48px */
  --spacing-4xl: 4rem;           /* 64px */
}
```

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile */
@media (max-width: 768px) { }

/* Tablet */
@media (min-width: 769px) and (max-width: 1024px) { }

/* Desktop */
@media (min-width: 1025px) { }
```

## 🎬 Gestion du Contenu

### Structure des Données
```javascript
// Dans data.js
const contentData = [
    {
        id: 1,
        title: "Stranger Things",
        description: "Description du contenu...",
        image: "url-de-l-image",
        trailer: "url-de-la-video",
        genre: ["Science-fiction", "Horreur"],
        year: 2016,
        rating: "TV-14",
        cast: ["Winona Ryder", "David Harbour"],
        director: "Duffer Brothers",
        duration: "4 saisons",
        languages: ["Anglais", "Français"],
        category: "series",
        isNetflixOriginal: true
    }
];
```

## 🚀 Ajout de Nouvelles Fonctionnalités

### 1. Nouvelle Page
1. Créer le fichier HTML dans `/pages/`
2. Créer le fichier CSS dans `/css/`
3. Créer le fichier JS dans `/js/`
4. Mettre à jour la navigation

### 2. Nouveau Thème
1. Ajouter les variables CSS dans `styles.css`
2. Créer les styles spécifiques
3. Ajouter le bouton dans la navigation
4. Mettre à jour `switchTheme()` dans `script.js`

### 3. Nouvelle Section Netflix
1. Ajouter la section dans `home.html`
2. Créer la fonction de chargement dans `netflix-script.js`
3. Ajouter les données dans `data.js`

## 🐛 Débogage

### Console du Navigateur
- Ouvrir les outils de développement (F12)
- Vérifier la console pour les erreurs JavaScript
- Utiliser `console.log()` pour déboguer

### LocalStorage
```javascript
// Vérifier les données stockées
console.log(localStorage.getItem('streamflix-my-list'));
console.log(localStorage.getItem('streamflix-theme'));
```

### Réseau
- Vérifier que tous les fichiers se chargent correctement
- Vérifier les erreurs 404 dans l'onglet Network

## 📝 Bonnes Pratiques

### Code
- Toujours commenter les fonctions complexes
- Utiliser des noms de variables descriptifs
- Organiser le code en sections logiques
- Tester sur différents navigateurs

### CSS
- Utiliser les variables CSS pour la cohérence
- Organiser les styles par composants
- Utiliser des classes sémantiques
- Tester la responsivité

### JavaScript
- Utiliser `const` et `let` au lieu de `var`
- Gérer les erreurs avec `try/catch`
- Utiliser des fonctions pures quand possible
- Documenter les fonctions avec des commentaires

## 🔄 Mise à Jour

### Version 2.0.0
- Réorganisation en dossiers
- Ajout des commentaires détaillés
- Amélioration de l'interface Netflix
- Système d'aperçu au clic
- Gestion améliorée de la liste personnelle

### Prochaines Versions
- Intégration d'un lecteur vidéo
- Système de recommandations
- Profils utilisateur multiples
- Mode hors ligne
- API externe pour le contenu
