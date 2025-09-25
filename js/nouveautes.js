/* ========================================
   STREAMFLIX - PAGE NOUVEAUTÉS
   ======================================== */

// ========================================
// VARIABLES GLOBALES
// ========================================

const categories = {
  'this-week': 'Cette semaine',
  'this-month': 'Ce mois',
  'netflix-originals': 'Nouveautés Netflix',
  'action-new': 'Nouveautés Action',
  'comedy-new': 'Nouveautés Comédie',
  'drama-new': 'Nouveautés Drame'
};

// ========================================
// INITIALISATION
// ========================================

document.addEventListener('DOMContentLoaded', async () => {
    await loadNouveautesContent();
    initializeEventListeners();
    console.log('Page Nouveautés initialisée!');
});

// ========================================
// CHARGEMENT DU CONTENU
// ======================================== 

async function loadNouveautesContent() {
    console.log('🆕 Chargement du contenu nouveautés avec API TMDB...');
    
    try {
        // Vérifier si tmdbService est disponible
        if (typeof tmdbService === 'undefined') {
            console.warn('⚠️ tmdbService non disponible, utilisation du contenu local');
            loadNouveautesContentLocal();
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
        
        // Charger chaque catégorie avec les vraies données
        await loadCategoryContentWithTMDB('this-week', trendingMovies);
        await loadCategoryContentWithTMDB('this-month', popularMovies);
        await loadCategoryContentWithTMDB('netflix-originals', netflixOriginals);
        await loadCategoryContentWithTMDB('action-new', popularMovies.filter(m => m.genre && m.genre.includes('Action')));
        await loadCategoryContentWithTMDB('comedy-new', popularMovies.filter(m => m.genre && m.genre.includes('Comédie')));
        await loadCategoryContentWithTMDB('drama-new', popularMovies.filter(m => m.genre && m.genre.includes('Drame')));
        
        console.log('✅ Contenu nouveautés chargé avec succès');
        
    } catch (error) {
        console.error('❌ Erreur lors du chargement du contenu nouveautés:', error);
        // Fallback vers le contenu local
        loadNouveautesContentLocal();
    }
}

/**
 * Charge le contenu nouveautés avec les données locales (fallback)
 */
function loadNouveautesContentLocal() {
    console.log('📺 Chargement du contenu nouveautés local...');
    
    // Charger chaque catégorie
    Object.keys(categories).forEach(category => {
        loadCategoryContent(category);
    });
}

/**
 * Charge le contenu d'une catégorie avec les données TMDB
 */
async function loadCategoryContentWithTMDB(category, content) {
    const grid = document.querySelector(`[data-category="${category}"]`);
    if (!grid) return;
    
    // Afficher le loading
    showLoadingState(grid);
    
    try {
        // Attendre un petit délai pour l'effet visuel
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Afficher le contenu TMDB
        grid.innerHTML = content.slice(0, 10).map(item => createNouveautesCard(item, category)).join('');
        
        // Ajouter les event listeners
        addNouveautesEventListeners(grid);
        
        hideLoadingState(grid);
        
    } catch (error) {
        console.error(`Erreur lors du chargement de la catégorie ${category}:`, error);
        hideLoadingState(grid);
    }
}

function loadCategoryContent(category) {
    const grid = document.querySelector(`[data-category="${category}"]`);
    if (!grid) return;
    
    // Afficher le loading
    showLoadingState(grid);
    
    // Simuler un délai de chargement
    setTimeout(() => {
        const content = getNouveautesByCategory(category);
        grid.innerHTML = content.map(item => createNouveautesCard(item, category)).join('');
        
        // Ajouter les event listeners
        addNouveautesEventListeners(grid);
        
        hideLoadingState(grid);
    }, 500 + Math.random() * 1000); // Délai aléatoire pour simuler le chargement
}

function getNouveautesByCategory(category) {
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    
    switch (category) {
        case 'this-week':
            return allContent.slice(0, 6).map(item => ({
                ...item,
                isNew: true,
                dateAdded: 'Cette semaine'
            }));
            
        case 'this-month':
            return allContent.slice(6, 12).map(item => ({
                ...item,
                isNew: true,
                dateAdded: 'Ce mois'
            }));
            
        case 'netflix-originals':
            return allContent.filter(item => item.isNetflixOriginal).slice(0, 6).map(item => ({
                ...item,
                isNew: true,
                dateAdded: 'Nouveau'
            }));
            
        case 'action-new':
            return allContent.filter(item => item.genre.includes('Action')).slice(0, 6).map(item => ({
                ...item,
                isNew: true,
                dateAdded: 'Nouveau'
            }));
            
        case 'comedy-new':
            return allContent.filter(item => item.genre.includes('Comédie')).slice(0, 6).map(item => ({
                ...item,
                isNew: true,
                dateAdded: 'Nouveau'
            }));
            
        case 'drama-new':
            return allContent.filter(item => item.genre.includes('Drame')).slice(0, 6).map(item => ({
                ...item,
                isNew: true,
                dateAdded: 'Nouveau'
            }));
            
        default:
            return [];
    }
}

function createNouveautesCard(content, category) {
    const badgeText = getBadgeText(category, content);
    
    // Gérer les données TMDB
    const imageUrl = content.image || (content.tmdbData ? `https://image.tmdb.org/t/p/w500${content.tmdbData.poster_path}` : 'https://via.placeholder.com/200x300/333/fff?text=No+Image');
    const title = content.title || content.name || 'Titre inconnu';
    const year = content.year || (content.tmdbData ? new Date(content.tmdbData.release_date || content.tmdbData.first_air_date).getFullYear() : 'N/A');
    const rating = content.rating || (content.tmdbData ? (content.tmdbData.adult ? 'R' : 'PG-13') : 'N/A');
    const genres = content.genre || content.genres || [];
    const dateAdded = content.dateAdded || 'Nouveau';
    
    return `
        <div class="nouveautes-card" data-movie-id="${content.id}">
            <div class="nouveautes-card__image">
                <img src="${imageUrl}" alt="${title}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x300/333/fff?text=No+Image'">
                <div class="nouveautes-card__badge">${badgeText}</div>
                <div class="nouveautes-card__date">${dateAdded}</div>
                <div class="nouveautes-card__overlay">
                    <button class="nouveautes-play-btn" data-movie-id="${content.id}">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="nouveautes-card__info">
                <h3 class="nouveautes-card__title">${title}</h3>
                <div class="nouveautes-card__meta">
                    <span class="nouveautes-card__rating">${rating}</span>
                    <span class="nouveautes-card__year">${year}</span>
                </div>
                <div class="nouveautes-card__genres">
                    ${genres.slice(0, 2).map(genre => 
                        `<span class="nouveautes-genre-tag">${genre}</span>`
                    ).join('')}
                </div>
            </div>
        </div>
    `;
}

function getBadgeText(category, content) {
    if (content.isNetflixOriginal) return 'NETFLIX';
    if (category === 'this-week') return 'NOUVEAU';
    if (category === 'this-month') return 'RÉCENT';
    return 'NOUVEAU';
}

// ========================================
// EVENT LISTENERS
// ========================================

function initializeEventListeners() {
    // Navigation mobile
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('nav-open');
        });
    }
    
    // Fermer le menu mobile lors du clic sur un lien
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            if (navToggle && navMenu) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('nav-open');
            }
        });
    });
}

function addNouveautesEventListeners(container) {
    const cards = container.querySelectorAll('.nouveautes-card');
    const playBtns = container.querySelectorAll('.nouveautes-play-btn');
    
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Ne pas déclencher si on clique sur le bouton play
            if (!e.target.closest('.nouveautes-play-btn')) {
                const movieId = card.dataset.movieId;
                window.location.href = `movie-detail.html?id=${movieId}`;
            }
        });
    });
    
    playBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const movieId = btn.dataset.movieId;
            const movie = getContentById(parseInt(movieId));
            if (movie) {
                showQuickPlayModal(movie);
            }
        });
    });
}

// ========================================
// MODAL DE LECTURE RAPIDE
// ========================================

function showQuickPlayModal(movie) {
    const modal = document.createElement('div');
    modal.className = 'quick-play-modal';
    modal.innerHTML = `
        <div class="quick-play-modal__backdrop"></div>
        <div class="quick-play-modal__content">
            <div class="quick-play-modal__header">
                <h3>${movie.title}</h3>
                <button class="quick-play-modal__close">&times;</button>
            </div>
            <div class="quick-play-modal__video">
                <video controls autoplay>
                    <source src="${movie.trailer}" type="video/mp4">
                    Votre navigateur ne supporte pas la lecture vidéo.
                </video>
            </div>
            <div class="quick-play-modal__actions">
                <button class="btn btn--primary" onclick="window.location.href='movie-detail.html?id=${movie.id}'">
                    Plus d'infos
                </button>
                <button class="btn btn--secondary" onclick="addToMyList(${movie.id})">
                    Ma Liste
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Event listeners pour fermer la modal
    const closeBtn = modal.querySelector('.quick-play-modal__close');
    const backdrop = modal.querySelector('.quick-play-modal__backdrop');
    
    closeBtn.addEventListener('click', closeQuickPlayModal);
    backdrop.addEventListener('click', closeQuickPlayModal);
    
    // Fermer avec Escape
    document.addEventListener('keydown', handleQuickModalKeydown);
}

function closeQuickPlayModal() {
    const modal = document.querySelector('.quick-play-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleQuickModalKeydown);
    }
}

function handleQuickModalKeydown(e) {
    if (e.key === 'Escape') {
        closeQuickPlayModal();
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
// ÉTATS DE CHARGEMENT
// ========================================

function showLoadingState(container) {
    const loadingHTML = `
        <div class="nouveautes-loading">
            <div class="nouveautes-spinner"></div>
        </div>
    `;
    container.innerHTML = loadingHTML;
}

function hideLoadingState(container) {
    // Le contenu sera chargé par createNouveautesCard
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
// ANALYTICS
// ========================================

function trackEvent(category, action, label) {
    console.log(`Analytics: ${category} - ${action} - ${label}`);
    // Intégration avec Google Analytics ou autre service
}

// ========================================
// GESTION DES ERREURS
// ========================================

window.addEventListener('error', (e) => {
    console.error('Erreur détectée:', e.error);
    showNotification('Une erreur est survenue. Veuillez réessayer.');
});
