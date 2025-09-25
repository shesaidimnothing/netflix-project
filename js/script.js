/* ========================================
   STREAMFLIX - JAVASCRIPT INTERACTIONS
   ========================================
   
   Ce fichier contient toutes les interactions JavaScript principales
   pour la plateforme StreamFlix, incluant :
   - Gestion du header sticky
   - Navigation mobile
   - Système de thèmes
   - Chargement du contenu
   - Animations et effets
   
   Auteur: StreamFlix Team
   Version: 2.0
   Date: 2024
   ======================================== */

// ========================================
// VARIABLES GLOBALES
// ========================================

// Éléments DOM principaux
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const searchBtn = document.getElementById('search-btn');
const searchBar = document.getElementById('search-bar');
const themeButtons = document.querySelectorAll('.theme-btn');
const movieCards = document.querySelectorAll('.movie-card');

// ========================================
// GESTION DU SCROLL ET HEADER STICKY
// ========================================

let lastScrollY = window.scrollY;
let ticking = false;

function updateHeader() {
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollY = scrollY;
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);

// ========================================
// NAVIGATION MOBILE
// ========================================

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('nav-open');
});

// Fermer le menu mobile lors du clic sur un lien
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('nav-open');
    });
});

// ========================================
// RECHERCHE
// ========================================

searchBtn.addEventListener('click', () => {
    searchBar.classList.toggle('active');
    if (searchBar.classList.contains('active')) {
        searchBar.querySelector('.search-input').focus();
    }
});

// Fermer la recherche en cliquant à l'extérieur
document.addEventListener('click', (e) => {
    if (!searchContainer.contains(e.target)) {
        searchBar.classList.remove('active');
    }
});

const searchContainer = document.querySelector('.search-container');

// ========================================
// SYSTÈME DE THÈMES
// ========================================

// Charger le thème sauvegardé
const savedTheme = localStorage.getItem('streamflix-theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeButtons(savedTheme);

// Gestionnaire pour les boutons de thème
themeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const theme = button.getAttribute('data-theme');
        changeTheme(theme);
    });
});

function changeTheme(theme) {
    // Transition fluide entre thèmes
    document.documentElement.style.transition = 'all 0.3s ease-in-out';
    document.documentElement.setAttribute('data-theme', theme);
    
    // Sauvegarder le choix
    localStorage.setItem('streamflix-theme', theme);
    
    // Mettre à jour les boutons
    updateThemeButtons(theme);
    
    // Supprimer la transition après l'animation
    setTimeout(() => {
        document.documentElement.style.transition = '';
    }, 300);
}

function updateThemeButtons(activeTheme) {
    themeButtons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('data-theme') === activeTheme) {
            button.classList.add('active');
        }
    });
}

// ========================================
// ANIMATIONS DES CARTES DE FILMS
// ========================================

// Animation d'apparition en cascade
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observer toutes les cartes de films
movieCards.forEach(card => {
    card.style.animationPlayState = 'paused';
    observer.observe(card);
});

// ========================================
// EFFETS 3D SUR LES CARTES
// ========================================

movieCards.forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        card.addEventListener('mousemove', handleMouseMove);
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.3s ease';
        card.removeEventListener('mousemove', handleMouseMove);
    });
});

function handleMouseMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateX = (mouseY / rect.height) * -10;
    const rotateY = (mouseX / rect.width) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    card.style.transition = 'none';
}

// ========================================
// PARALLAX HERO SECTION
// ========================================

const hero = document.querySelector('.hero');
const heroVideo = document.querySelector('.hero__video');

if (hero && heroVideo) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        
        heroVideo.style.transform = `translateY(${parallax}px)`;
    });
}

// ========================================
// NAVIGATION ADAPTIVE INTELLIGENTE
// ========================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

function updateActiveNavLink() {
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ========================================
// LOADING SKELETON
// ========================================

function createSkeletonCards(count) {
    const skeletonHTML = Array.from({ length: count }, () => `
        <div class="movie-card skeleton">
            <div class="movie-card__image skeleton-image"></div>
            <div class="movie-card__info">
                <div class="skeleton-text"></div>
                <div class="skeleton-text"></div>
            </div>
        </div>
    `).join('');
    
    return skeletonHTML;
}

// ========================================
// SIMULATION DE CHARGEMENT
// ========================================

function simulateLoading() {
    const movieGrids = document.querySelectorAll('.movie-grid');
    
    movieGrids.forEach(grid => {
        const originalContent = grid.innerHTML;
        grid.innerHTML = createSkeletonCards(6);
        
        setTimeout(() => {
            grid.innerHTML = originalContent;
            // Ré-observer les nouvelles cartes
            grid.querySelectorAll('.movie-card').forEach(card => {
                observer.observe(card);
            });
        }, 2000);
    });
}

// ========================================
// GESTION DES MÉDIAS RESPONSIVES
// ========================================

function handleResponsiveImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// GESTION DU CLAVIER
// ========================================

document.addEventListener('keydown', (e) => {
    // Échapper pour fermer les modales
    if (e.key === 'Escape') {
        searchBar.classList.remove('active');
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
    
    // Ctrl/Cmd + K pour ouvrir la recherche
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchBar.classList.add('active');
        searchBar.querySelector('.search-input').focus();
    }
});

// ========================================
// PERFORMANCE ET OPTIMISATIONS
// ========================================

// Debounce pour les événements de scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle pour les animations
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// INITIALISATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialiser les animations
    handleResponsiveImages();
    
    // Attendre que tous les scripts soient chargés
    setTimeout(() => {
        // Charger le contenu avec les vraies données
        loadContentWithRealData();
    }, 100);
    
    console.log('StreamFlix initialisé avec succès!');
});

// ========================================
// CHARGEMENT DU CONTENU RÉEL
// ========================================

async function loadContentWithRealData() {
    console.log('🎬 Chargement du contenu avec l\'API TMDB...');
    
    // Vérifier que tmdbService est disponible
    if (typeof tmdbService === 'undefined') {
        console.warn('⚠️ tmdbService non disponible, utilisation du contenu local');
        loadContentWithLocalData();
        return;
    }
    
    try {
        // Afficher un indicateur de chargement
        showLoadingIndicator();
        
        // Charger le contenu en parallèle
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
        
        // Charger les sections Netflix si disponibles
        if (typeof loadNetflixSections === 'function') {
            console.log('🎬 Chargement des sections Netflix...');
            loadNetflixSections();
        } else {
            console.log('📺 Chargement du contenu standard...');
            loadTrendingContent();
            loadMoviesContent();
            loadSeriesContent();
        }
        
        // Mettre à jour les données avec les vraies données TMDB
        updateContentWithTMDBData({
            trendingMovies,
            popularMovies,
            popularTVShows,
            netflixOriginals
        });
        
        console.log('✅ Contenu chargé avec succès');
        
    } catch (error) {
        console.error('❌ Erreur lors du chargement du contenu:', error);
        showErrorMessage('Erreur lors du chargement du contenu');
        
        // Fallback vers le contenu local
        if (typeof loadNetflixSections === 'function') {
            loadNetflixSections();
        } else {
            loadTrendingContent();
            loadMoviesContent();
            loadSeriesContent();
        }
    } finally {
        hideLoadingIndicator();
    }
    
    // Mettre à jour la hero section
    updateHeroSection();
}

/**
 * Charge le contenu avec les données locales (fallback)
 */
function loadContentWithLocalData() {
    console.log('📺 Chargement du contenu local...');
    
    // Charger les sections Netflix si disponibles
    if (typeof loadNetflixSections === 'function') {
        console.log('🎬 Chargement des sections Netflix...');
        loadNetflixSections();
    } else {
        console.log('📺 Chargement du contenu standard...');
        loadTrendingContent();
        loadMoviesContent();
        loadSeriesContent();
    }
    
    // Mettre à jour la hero section
    updateHeroSection();
}

function loadTrendingContent() {
    const trendingGrid = document.querySelector('[data-category="trending"]');
    if (!trendingGrid) return;
    
    const trendingContent = getContentByCategory('trending');
    trendingGrid.innerHTML = trendingContent.map(movie => createMovieCard(movie)).join('');
    
    // Ajouter les event listeners
    addMovieCardEventListeners(trendingGrid);
}

function loadMoviesContent() {
    const moviesGrid = document.querySelector('[data-category="movies"]');
    if (!moviesGrid) return;
    
    const moviesContent = getContentByCategory('movies');
    moviesGrid.innerHTML = moviesContent.map(movie => createMovieCard(movie)).join('');
    
    // Ajouter les event listeners
    addMovieCardEventListeners(moviesGrid);
}

function loadSeriesContent() {
    const seriesGrid = document.querySelector('[data-category="series"]');
    if (!seriesGrid) return;
    
    const seriesContent = getContentByCategory('series');
    seriesGrid.innerHTML = seriesContent.map(series => createMovieCard(series)).join('');
    
    // Ajouter les event listeners
    addMovieCardEventListeners(seriesGrid);
}

function createMovieCard(content) {
    return `
        <div class="movie-card" data-movie-id="${content.id}">
            <div class="movie-card__image">
                <img src="${content.image}" alt="${content.title}" loading="lazy">
                <div class="movie-card__overlay">
                    <button class="play-btn" data-movie-id="${content.id}">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="movie-card__info">
                <h3 class="movie-card__title">${content.title}</h3>
                <div class="movie-card__meta">
                    <span class="rating">${content.rating}</span>
                    <span class="year">${content.year}</span>
                </div>
                <div class="movie-card__genres">
                    ${content.genre.slice(0, 2).map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
}

function addMovieCardEventListeners(container) {
    const movieCards = container.querySelectorAll('.movie-card');
    const playBtns = container.querySelectorAll('.play-btn');
    
    movieCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Ne pas déclencher si on clique sur le bouton play
            if (!e.target.closest('.play-btn')) {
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

function updateHeroSection() {
    const heroTitle = document.querySelector('.hero__title');
    const heroDescription = document.querySelector('.hero__description');
    const heroVideo = document.querySelector('.hero__video');
    
    // Vérifier si Big Buck Bunny est déjà affiché
    if (heroTitle && heroTitle.textContent.includes('Big Buck Bunny')) {
        console.log('🎬 Big Buck Bunny déjà affiché, pas de modification');
        return;
    }
    
    // Utiliser le premier contenu trending comme hero
    const heroContent = getContentByCategory('trending')[0];
    
    if (heroContent && heroTitle && heroDescription) {
        heroTitle.textContent = heroContent.title;
        heroDescription.textContent = heroContent.description;
        
        if (heroVideo) {
            heroVideo.src = heroContent.trailer;
        }
    }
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
// GESTION DES ERREURS
// ========================================

window.addEventListener('error', (e) => {
    console.error('Erreur détectée:', e.error);
});

// ========================================
// INTÉGRATION TMDB API
// ========================================

/**
 * Met à jour le contenu avec les données TMDB
 * @param {Object} data - Données TMDB
 */
function updateContentWithTMDBData(data) {
    const { trendingMovies, popularMovies, popularTVShows, netflixOriginals } = data;
    
    // Mettre à jour les sections avec les vraies données
    updateSectionContent('trending', trendingMovies);
    updateSectionContent('movies', popularMovies);
    updateSectionContent('series', popularTVShows);
    updateSectionContent('netflix', netflixOriginals);
    
    // Mettre à jour le hero avec un film tendance
    if (trendingMovies.length > 0) {
        updateHeroSectionWithTMDB(trendingMovies[0]);
    }
}

/**
 * Met à jour une section avec du contenu TMDB
 * @param {string} sectionId - ID de la section
 * @param {Array} content - Contenu à afficher
 */
function updateSectionContent(sectionId, content) {
    const section = document.querySelector(`[data-category="${sectionId}"]`);
    if (!section) return;
    
    // Vider la section
    section.innerHTML = '';
    
    // Ajouter le contenu
    content.slice(0, 10).forEach(item => {
        const card = createTMDBCard(item);
        section.appendChild(card);
    });
    
    // Ajouter les event listeners
    addNetflixCardEventListeners(section);
}

/**
 * Crée une carte à partir des données TMDB
 * @param {Object} item - Données de l'item
 * @returns {HTMLElement} Élément de carte
 */
function createTMDBCard(item) {
    const card = document.createElement('div');
    card.className = 'movie-card netflix-style';
    card.dataset.movieId = item.id;
    card.dataset.category = item.category;
    
    const badge = getBadgeForCategory(item.category, item);
    const progressBar = item.progress ? createProgressBar(item.progress) : '';
    
    card.innerHTML = `
        <div class="movie-card__image">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            ${badge}
            ${progressBar}
        </div>
        <div class="movie-card__overlay">
            <button class="play-btn" data-movie-id="${item.id}">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </button>
        </div>
        <div class="movie-card__info">
            <h3 class="movie-card__title">${item.title}</h3>
            <div class="movie-card__meta">
                <span class="rating">${item.rating}</span>
                <span class="year">${item.year}</span>
            </div>
            <div class="movie-card__genres">
                ${(item.genre || []).slice(0, 2).map(genre => 
                    `<span class="genre-tag">${genre}</span>`
                ).join('')}
            </div>
        </div>
    `;
    
    return card;
}

/**
 * Met à jour la section hero avec un film TMDB
 * @param {Object} movie - Données du film
 */
function updateHeroSectionWithTMDB(movie) {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Mettre à jour l'image de fond
    const heroImage = hero.querySelector('.hero__image');
    if (heroImage && movie.backdrop) {
        heroImage.src = movie.backdrop;
    }
    
    // Mettre à jour le titre
    const heroTitle = hero.querySelector('.hero__title');
    if (heroTitle) {
        heroTitle.textContent = movie.title;
    }
    
    // Mettre à jour la description
    const heroDescription = hero.querySelector('.hero__description');
    if (heroDescription) {
        heroDescription.textContent = movie.description;
    }
    
    // Mettre à jour les boutons
    const heroButtons = hero.querySelector('.hero__buttons');
    if (heroButtons) {
        heroButtons.innerHTML = `
            <button class="btn btn--primary" onclick="launchMovie(${movie.id})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                </svg>
                Lancer
            </button>
            <button class="btn btn--secondary" onclick="addToMyList(${movie.id})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                Ma Liste
            </button>
        `;
    }
}

/**
 * Affiche un indicateur de chargement
 */
function showLoadingIndicator() {
    const loadingIndicator = document.createElement('div');
    loadingIndicator.id = 'loading-indicator';
    loadingIndicator.className = 'loading-indicator';
    loadingIndicator.innerHTML = `
        <div class="loading-spinner"></div>
        <p>Chargement du contenu...</p>
    `;
    document.body.appendChild(loadingIndicator);
}

/**
 * Cache l'indicateur de chargement
 */
function hideLoadingIndicator() {
    const loadingIndicator = document.getElementById('loading-indicator');
    if (loadingIndicator) {
        loadingIndicator.remove();
    }
}

/**
 * Affiche un message d'erreur
 * @param {string} message - Message d'erreur
 */
function showErrorMessage(message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.innerHTML = `
        <div class="error-content">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <p>${message}</p>
        </div>
    `;
    document.body.appendChild(errorMessage);
    
    // Supprimer après 5 secondes
    setTimeout(() => {
        errorMessage.remove();
    }, 5000);
}

// ========================================
// SERVICE WORKER (PWA)
// ========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW enregistré avec succès:', registration);
            })
            .catch(registrationError => {
                console.log('Échec de l\'enregistrement du SW:', registrationError);
            });
    });
}

// ========================================
// ANALYTICS ET MÉTRIQUES
// ========================================

function trackEvent(category, action, label) {
    // Intégration avec Google Analytics ou autre service
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label
        });
    }
}

// Tracker les interactions importantes
document.addEventListener('click', (e) => {
    if (e.target.matches('.play-btn')) {
        trackEvent('Video', 'Play', e.target.closest('.movie-card').dataset.movie);
    }
    
    if (e.target.matches('.theme-btn')) {
        trackEvent('UI', 'Theme Change', e.target.dataset.theme);
    }
    
    if (e.target.matches('.nav__link')) {
        trackEvent('Navigation', 'Menu Click', e.target.textContent);
    }
});

// ========================================
// EXPORT POUR TESTS
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        changeTheme,
        updateActiveNavLink,
        createSkeletonCards
    };
}
