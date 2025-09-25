/* ========================================
   STREAMFLIX - FONCTIONNALITÉS NETFLIX
   ========================================
   
   Ce fichier contient toutes les fonctionnalités spécifiques
   pour reproduire l'expérience Netflix, incluant :
   - Système de rangées horizontales
   - Aperçu au clic (hover preview)
   - Gestion des sections Netflix
   - Cartes avec badges et progressions
   - Système de lancement de contenu
   
   Fonctionnalités principales :
   - loadNetflixSections() : Charge toutes les sections Netflix
   - createNetflixCard() : Crée des cartes style Netflix
   - showMoviePreview() : Affiche l'aperçu au clic
   - launchMovie() : Lance un film/série
   - addToMyList() : Gère la liste personnelle
   
   Auteur: StreamFlix Team
   Version: 2.0
   Date: 2024
   ======================================== */

// ========================================
// CHARGEMENT DU CONTENU NETFLIX
// ========================================

/**
 * Mappe les genres TMDB vers les catégories françaises
 */
function mapGenreToCategory(genres, targetCategory) {
    if (!genres || !Array.isArray(genres)) return false;
    
    const genreMap = {
        'action': ['action', 'aventure', 'adventure'],
        'comedy': ['comedy', 'comédie', 'comedy'],
        'drama': ['drama', 'drame'],
        'animation': ['animation', 'family', 'animé', 'familial']
    };
    
    const targetGenres = genreMap[targetCategory] || [];
    
    return genres.some(genre => 
        targetGenres.some(targetGenre => 
            genre.toLowerCase().includes(targetGenre.toLowerCase())
        )
    );
}

async function loadContentWithRealData() {
    await loadNetflixSections();
    
    // Vérifier si Big Buck Bunny est déjà affiché avant de mettre à jour
    const heroTitle = document.querySelector('.hero__title');
    if (!heroTitle || !heroTitle.textContent.includes('Big Buck Bunny')) {
        updateHeroSection();
    } else {
        console.log('🎬 Big Buck Bunny conservé, pas de mise à jour du hero');
    }
    
    console.log('Contenu chargé avec données réelles!');
}

async function loadNetflixSections() {
    console.log('🎬 Chargement des sections Netflix avec API TMDB...');
    
    try {
        // Vérifier si tmdbService est disponible
        if (typeof tmdbService === 'undefined') {
            console.warn('⚠️ tmdbService non disponible, utilisation du contenu local');
            loadNetflixSectionsLocal();
            return;
        }
        
        // Charger le contenu TMDB en parallèle
        const [
            trendingMovies,
            popularMovies,
            popularTVShows,
            netflixOriginals
        ] = await Promise.all([
            tmdbService.getTrendingMovies('week'),
            tmdbService.getPopularMovies(1),
            tmdbService.getPopularTVShows(1),
            tmdbService.getNetflixOriginals(1)
        ]);
        
        // Continue Watching (utilise les films populaires récents)
        loadSectionContent('continue-watching', popularMovies.slice(0, 6));
        
        // Top 10 (utilise les films tendance)
        loadSectionContent('top10', trendingMovies.slice(0, 10));
        
        // Animation (filtre les films d'animation)
        const animationMovies = popularMovies.filter(movie => 
            mapGenreToCategory(movie.genre, 'animation')
        );
        loadSectionContent('animation', animationMovies.length > 0 ? animationMovies : popularMovies.slice(0, 6));
        
        // Netflix Originals (utilise l'API TMDB)
        loadSectionContent('netflix-originals', netflixOriginals);
        
        // Trending (utilise l'API TMDB)
        loadSectionContent('trending', trendingMovies);
        
        // Movies (utilise l'API TMDB)
        loadSectionContent('movies', popularMovies);
        
        // Series (utilise l'API TMDB)
        loadSectionContent('series', popularTVShows);
        
        // Action (filtre les films d'action)
        const actionMovies = popularMovies.filter(movie => 
            mapGenreToCategory(movie.genre, 'action')
        );
        loadSectionContent('action', actionMovies.length > 0 ? actionMovies : popularMovies.slice(0, 6));
        
        // Comedy (filtre les comédies)
        const comedyMovies = popularMovies.filter(movie => 
            mapGenreToCategory(movie.genre, 'comedy')
        );
        loadSectionContent('comedy', comedyMovies.length > 0 ? comedyMovies : popularMovies.slice(0, 6));
        
        // Drama (filtre les drames)
        const dramaMovies = popularMovies.filter(movie => 
            mapGenreToCategory(movie.genre, 'drama')
        );
        loadSectionContent('drama', dramaMovies.length > 0 ? dramaMovies : popularMovies.slice(0, 6));
        
        console.log('✅ Sections Netflix chargées avec succès');
        
    } catch (error) {
        console.error('❌ Erreur lors du chargement des sections Netflix:', error);
        // Fallback vers le contenu local
        loadNetflixSectionsLocal();
    }
    
    // Ajouter les event listeners
    addNetflixCardEventListeners(document);
}

/**
 * Charge les sections Netflix avec les données locales (fallback)
 */
function loadNetflixSectionsLocal() {
    console.log('📺 Chargement des sections Netflix locales...');
    
    // Continue Watching
    loadSectionContent('continue-watching', getContinueWatchingContent());
    
    // Top 10
    loadSectionContent('top10', getTop10Content());
    
    // Animation
    loadSectionContent('animation', getAnimationContent());
    
    // Netflix Originals
    loadSectionContent('netflix-originals', getNetflixOriginalsContent());
    
    // Trending
    loadSectionContent('trending', getTrendingContent());
    
    // Movies
    loadSectionContent('movies', getMoviesContent());
    
    // Series
    loadSectionContent('series', getSeriesContent());
    
    // Action
    loadSectionContent('action', getActionContent());
    
    // Comedy
    loadSectionContent('comedy', getComedyContent());
    
    // Drama
    loadSectionContent('drama', getDramaContent());
}

function loadSectionContent(category, content) {
    const container = document.querySelector(`[data-category="${category}"]`);
    if (!container) return;
    
    container.innerHTML = content.map(item => createNetflixCard(item, category)).join('');
    addNetflixCardEventListeners(container);
}

function getContinueWatchingContent() {
    // Simuler des films en cours de visionnage
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    return allContent.slice(0, 6).map(item => ({
        ...item,
        progress: Math.floor(Math.random() * 80) + 10, // 10-90% de progression
        isContinueWatching: true
    }));
}

function getTop10Content() {
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    return allContent.slice(0, 10).map((item, index) => ({
        ...item,
        top10Position: index + 1,
        isTop10: true
    }));
}

function getAnimationContent() {
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    return allContent.filter(item => 
        item.genre.some(genre => 
            ['Animation', 'Famille', 'Aventure'].includes(genre)
        )
    ).slice(0, 8);
}

function getNetflixOriginalsContent() {
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    return allContent.filter(item => item.isNetflixOriginal).slice(0, 8);
}

function getTrendingContent() {
    return netflixContent.trending.slice(0, 8);
}

function getMoviesContent() {
    return netflixContent.movies.slice(0, 8);
}

function getSeriesContent() {
    return netflixContent.series.slice(0, 8);
}

function getActionContent() {
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    return allContent.filter(item => 
        item.genre.some(genre => 
            ['Action', 'Aventure', 'Thriller'].includes(genre)
        )
    ).slice(0, 8);
}

function getComedyContent() {
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    return allContent.filter(item => 
        item.genre.some(genre => 
            ['Comédie', 'Famille'].includes(genre)
        )
    ).slice(0, 8);
}

function getDramaContent() {
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    return allContent.filter(item => 
        item.genre.some(genre => 
            ['Drame', 'Romance'].includes(genre)
        )
    ).slice(0, 8);
}

// ========================================
// CRÉATION DES CARTES NETFLIX
// ========================================

function createNetflixCard(content, category) {
    // Vérifier que le contenu est valide
    if (!content || !content.id) {
        console.error('Contenu invalide pour la carte:', content);
        return '';
    }
    
    // Gérer les données TMDB
    const title = content.title || content.name || 'Titre inconnu';
    const imageUrl = content.image || (content.tmdbData ? `https://image.tmdb.org/t/p/w500${content.tmdbData.poster_path}` : 'https://via.placeholder.com/200x300/333/fff?text=No+Image');
    const year = content.year || (content.tmdbData ? new Date(content.tmdbData.release_date || content.tmdbData.first_air_date).getFullYear() : 'N/A');
    const rating = content.rating || (content.tmdbData ? (content.tmdbData.adult ? 'R' : 'PG-13') : 'N/A');
    const genres = content.genre || content.genres || [];
    
    const badge = getBadgeForCategory(category, content);
    const progressBar = content.progress ? createProgressBar(content.progress) : '';
    
    return `
        <div class="movie-card netflix-style" data-movie-id="${content.id}" data-category="${category}">
            <div class="movie-card__image">
                <img src="${imageUrl}" alt="${title}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x300/333/fff?text=No+Image'">
                ${badge}
                ${progressBar}
            </div>
            <div class="movie-card__overlay">
                <button class="play-btn" data-movie-id="${content.id}">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                </button>
            </div>
            <div class="movie-card__info">
                <h3 class="movie-card__title">${title}</h3>
                <div class="movie-card__meta">
                    <span class="rating">${rating}</span>
                    <span class="year">${year}</span>
                </div>
                <div class="movie-card__genres">
                    ${genres.slice(0, 2).map(genre => 
                        `<span class="genre-tag">${genre}</span>`
                    ).join('')}
                </div>
            </div>
        </div>
    `;
}

function getBadgeForCategory(category, content) {
    if (content.isTop10) {
        return `<div class="movie-card__badge top10">TOP 10</div>`;
    }
    if (content.isNetflixOriginal) {
        return `<div class="movie-card__badge netflix">NETFLIX</div>`;
    }
    if (category === 'continue-watching') {
        return `<div class="movie-card__badge">REPRENDRE</div>`;
    }
    return '';
}

function createProgressBar(progress) {
    return `
        <div class="movie-card__progress">
            <div class="movie-card__progress-bar" style="width: ${progress}%"></div>
        </div>
    `;
}

// ========================================
// EVENT LISTENERS NETFLIX
// ========================================

let lastClickTime = 0;
const CLICK_DEBOUNCE_TIME = 100; // 100ms entre les clics

function addNetflixCardEventListeners(container) {
    const cards = container.querySelectorAll('.movie-card.netflix-style');
    const playBtns = container.querySelectorAll('.play-btn');
    
    console.log('🎬 Ajout des event listeners à', cards.length, 'cartes');
    
    cards.forEach(card => {
        // Clic sur la carte pour afficher l'aperçu
        card.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('🎬 Clic sur la carte détecté');
            
            // Débounce pour éviter les clics multiples
            const now = Date.now();
            if (now - lastClickTime < CLICK_DEBOUNCE_TIME) {
                console.log('🎬 Clic ignoré (débounce) - attendez', CLICK_DEBOUNCE_TIME - (now - lastClickTime), 'ms');
                return;
            }
            lastClickTime = now;
            
            const movieId = card.dataset.movieId;
            console.log('🎬 ID du film:', movieId);
            
            if (!movieId) {
                console.error('ID de film manquant');
                return;
            }
            
            const movie = getContentById(parseInt(movieId));
            console.log('🎬 Film trouvé:', movie);
            
            if (movie && movie.title) {
                console.log('🎬 Affichage de l\'aperçu pour:', movie.title);
                showMoviePreview(movie);
            } else {
                console.error('Film non trouvé pour l\'ID:', movieId);
                
                // Essayer de récupérer les données depuis la carte cliquée
                const clickedCard = document.querySelector(`[data-movie-id="${movieId}"]`);
                if (clickedCard) {
                    const title = clickedCard.querySelector('.movie-card__title')?.textContent || 'Titre inconnu';
                    const year = clickedCard.querySelector('.movie-card__year')?.textContent || 'N/A';
                    const rating = clickedCard.querySelector('.movie-card__rating')?.textContent || 'N/A';
                    const image = clickedCard.querySelector('.movie-card__image img')?.src || '';
                    const category = clickedCard.dataset.category || 'movies';
                    
                    const movieFromCard = {
                        id: parseInt(movieId),
                        title: title,
                        description: 'Description non disponible pour le moment.',
                        image: image,
                        year: year,
                        rating: rating,
                        genre: ['Non disponible'],
                        duration: 'N/A',
                        category: category
                    };
                    
                    console.log('🎬 Utilisation des données de la carte:', movieFromCard.title);
                    showMoviePreview(movieFromCard);
                } else {
                    // Créer un film de fallback pour éviter l'erreur
                    const fallbackMovie = {
                        id: parseInt(movieId),
                        title: 'Film non disponible',
                        description: 'Ce contenu n\'est pas disponible pour le moment.',
                        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==',
                        year: 'N/A',
                        rating: 'N/A',
                        genre: ['Non disponible'],
                        duration: 'N/A'
                    };
                    showMoviePreview(fallbackMovie);
                }
            }
        });
    });
    
    playBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            
            // Débounce pour éviter les clics multiples
            const now = Date.now();
            if (now - lastClickTime < CLICK_DEBOUNCE_TIME) {
                return;
            }
            lastClickTime = now;
            
            const movieId = btn.dataset.movieId;
            if (!movieId) {
                console.error('ID de film manquant');
                return;
            }
            
            const movie = getContentById(parseInt(movieId));
            if (movie && movie.title) {
                showMoviePreview(movie);
            } else {
                console.error('Film non trouvé pour l\'ID:', movieId);
                
                // Essayer de récupérer les données depuis la carte cliquée
                const clickedCard = document.querySelector(`[data-movie-id="${movieId}"]`);
                if (clickedCard) {
                    const title = clickedCard.querySelector('.movie-card__title')?.textContent || 'Titre inconnu';
                    const year = clickedCard.querySelector('.movie-card__year')?.textContent || 'N/A';
                    const rating = clickedCard.querySelector('.movie-card__rating')?.textContent || 'N/A';
                    const image = clickedCard.querySelector('.movie-card__image img')?.src || '';
                    const category = clickedCard.dataset.category || 'movies';
                    
                    const movieFromCard = {
                        id: parseInt(movieId),
                        title: title,
                        description: 'Description non disponible pour le moment.',
                        image: image,
                        year: year,
                        rating: rating,
                        genre: ['Non disponible'],
                        duration: 'N/A',
                        category: category
                    };
                    
                    console.log('🎬 Utilisation des données de la carte:', movieFromCard.title);
                    showMoviePreview(movieFromCard);
                } else {
                    // Créer un film de fallback pour éviter l'erreur
                    const fallbackMovie = {
                        id: parseInt(movieId),
                        title: 'Film non disponible',
                        description: 'Ce contenu n\'est pas disponible pour le moment.',
                        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==',
                        year: 'N/A',
                        rating: 'N/A',
                        genre: ['Non disponible'],
                        duration: 'N/A'
                    };
                    showMoviePreview(fallbackMovie);
                }
            }
        });
    });
}

// ========================================
// APERÇU AU CLIC
// ========================================

async function showMoviePreview(movie) {
    console.log('🎬 showMoviePreview appelée avec:', movie);
    
    // Vérifier que le film existe et a les bonnes données
    if (!movie || !movie.title || !movie.id) {
        console.error('Données de film invalides:', movie);
        return;
    }
    
    // Si c'est un film TMDB, récupérer les détails complets
    if (movie.tmdbData) {
        try {
            const fullDetails = movie.category === 'movies' 
                ? await tmdbService.getMovieDetails(movie.id)
                : await tmdbService.getTVShowDetails(movie.id - 10000); // Retirer l'offset pour les séries
            
            if (fullDetails) {
                movie = fullDetails;
            }
        } catch (error) {
            console.error('Erreur lors de la récupération des détails:', error);
        }
    }
    
    // Fermer l'aperçu existant s'il y en a un
    hideMoviePreview();
    
    console.log('🎬 Création de l\'aperçu pour:', movie.title);
    
    const preview = document.createElement('div');
    preview.className = 'movie-preview';
    preview.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.8); z-index: 10000; display: flex; align-items: center; justify-content: center;';
    preview.innerHTML = `
        <div class="movie-preview__content">
            <div class="movie-preview__image">
                <img src="${movie.image}" alt="${movie.title}">
            </div>
            <button class="movie-preview__close">&times;</button>
            <div class="movie-preview__info">
                <h2 class="movie-preview__title">${movie.title}</h2>
                <div class="movie-preview__meta">
                    <span class="movie-preview__rating">${movie.rating}</span>
                    <span class="movie-preview__year">${movie.year}</span>
                    <span class="movie-preview__duration">${movie.duration}</span>
                </div>
                <div class="movie-preview__genres">
                    ${movie.genre.map(genre => 
                        `<span class="genre-tag">${genre}</span>`
                    ).join('')}
                </div>
                <p class="movie-preview__description">${movie.description}</p>
                <div class="movie-preview__actions">
                    <button class="movie-preview__btn movie-preview__btn--primary" onclick="launchMovie(${movie.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                        Lancer
                    </button>
                    <button class="movie-preview__btn movie-preview__btn--secondary" onclick="addToMyList(${movie.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                        </svg>
                        Ma Liste
                    </button>
                    <button class="movie-preview__btn movie-preview__btn--secondary" onclick="window.location.href='movie-detail.html?id=${movie.id}'">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                        </svg>
                        Plus d'infos
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(preview);
    console.log('🎬 Aperçu ajouté au DOM');
    
    // Animation d'apparition
    setTimeout(() => {
        preview.classList.add('active');
        console.log('🎬 Classe active ajoutée à l\'aperçu');
    }, 10);
    
    // Event listeners pour fermer
    const closeBtn = preview.querySelector('.movie-preview__close');
    closeBtn.addEventListener('click', hideMoviePreview);
    
    // Fermer en cliquant à l'extérieur
    preview.addEventListener('click', (e) => {
        if (e.target === preview) {
            hideMoviePreview();
        }
    });
    
    // Fermer avec Escape
    document.addEventListener('keydown', handlePreviewKeydown);
}

function hideMoviePreview() {
    const preview = document.querySelector('.movie-preview');
    if (preview) {
        console.log('🎬 Fermeture de l\'aperçu');
        preview.classList.remove('active');
        setTimeout(() => {
            preview.remove();
            console.log('🎬 Aperçu supprimé du DOM');
        }, 300);
        document.removeEventListener('keydown', handlePreviewKeydown);
    } else {
        console.log('🎬 Aucun aperçu à fermer');
    }
}

function handlePreviewKeydown(e) {
    if (e.key === 'Escape') {
        hideMoviePreview();
    }
}

// ========================================
// FONCTIONS DE LANCEMENT
// ========================================

function launchMovie(movieId) {
    const movie = getContentById(movieId);
    if (movie && movie.title) {
        // Simuler le lancement du film
        showNotification(`Lancement de ${movie.title}...`);
        
        // Fermer l'aperçu
        hideMoviePreview();
        
        // Ici vous pourriez intégrer un lecteur vidéo réel
        // Pour l'instant, on redirige vers la page de détail
        setTimeout(() => {
            window.location.href = `movie-detail.html?id=${movieId}`;
        }, 1000);
    } else {
        console.error('Film non trouvé pour l\'ID:', movieId);
        showNotification('Erreur: Film non trouvé');
    }
}

// ========================================
// GESTION DE MA LISTE
// ========================================

function addToMyList(movieId) {
    const myList = JSON.parse(localStorage.getItem('streamflix-my-list') || '[]');
    if (!myList.includes(movieId)) {
        myList.push(movieId);
        localStorage.setItem('streamflix-my-list', JSON.stringify(myList));
        showNotification('Ajouté à Ma Liste');
    } else {
        showNotification('Déjà dans Ma Liste');
    }
}

// ========================================
// NOTIFICATIONS
// ========================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Styles inline pour la notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-red);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ========================================
// EXPORT GLOBAL
// ========================================

// Rendre les fonctions disponibles globalement
if (typeof window !== 'undefined') {
    window.showMoviePreview = showMoviePreview;
    window.hideMoviePreview = hideMoviePreview;
    window.launchMovie = launchMovie;
    window.addToMyList = addToMyList;
    window.showNotification = showNotification;
}

// ========================================
// INITIALISATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Charger le contenu seulement si on est sur la page d'accueil
    if (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) {
        loadContentWithRealData();
    }
});
