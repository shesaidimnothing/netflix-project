/* ========================================
   STREAMFLIX - SEARCH FUNCTIONALITY
   ========================================
   
   Fonctionnalités de recherche avancées pour StreamFlix
   - Recherche en temps réel avec TMDB API
   - Suggestions automatiques
   - Filtrage par type de contenu
   - Interface utilisateur intuitive
   
   Auteur: StreamFlix Team
   Version: 2.0
   Date: 2024
   ======================================== */

// ========================================
// CONFIGURATION DE RECHERCHE
// ========================================

class SearchManager {
    constructor() {
        this.searchInput = document.getElementById('search-input');
        this.searchBtn = document.getElementById('search-btn');
        this.searchBar = document.getElementById('search-bar');
        this.searchClear = document.getElementById('search-clear');
        this.searchSuggestions = document.getElementById('search-suggestions');
        this.searchResults = document.getElementById('search-results');
        this.searchResultsGrid = document.getElementById('search-results-grid');
        this.searchCount = document.getElementById('search-count');
        this.searchLoading = document.getElementById('search-loading');
        this.searchEmpty = document.getElementById('search-empty');
        this.mainContent = document.getElementById('main-content');
        this.searchTabs = document.querySelectorAll('.search-tab');
        
        this.currentQuery = '';
        this.currentResults = { movies: [], tvShows: [], all: [] };
        this.currentTab = 'all';
        this.isSearchActive = false;
        this.searchTimeout = null;
        this.suggestionsTimeout = null;
        
        // Vérifier que les éléments essentiels existent
        if (!this.searchInput || !this.searchBtn) {
            console.warn('⚠️ Éléments de recherche non trouvés, SearchManager désactivé');
            return;
        }
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupSearchBar();
        console.log('🔍 Search Manager initialisé');
    }

    setupEventListeners() {
        // Recherche en temps réel
        this.searchInput.addEventListener('input', (e) => {
            this.handleSearchInput(e.target.value);
        });

        // Bouton de recherche
        this.searchBtn.addEventListener('click', () => {
            this.toggleSearchBar();
        });

        // Bouton de fermeture
        this.searchClear.addEventListener('click', () => {
            this.clearSearch();
        });

        // Fermer avec Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isSearchActive) {
                this.clearSearch();
            }
        });

        // Clic à l'extérieur pour fermer les suggestions
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                this.hideSuggestions();
            }
        });

        // Tabs de filtrage
        this.searchTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });
    }

    setupSearchBar() {
        // Animation de la barre de recherche
        this.searchBtn.addEventListener('click', () => {
            this.searchBar.classList.toggle('active');
            if (this.searchBar.classList.contains('active')) {
                this.searchInput.focus();
            }
        });
    }

    handleSearchInput(query) {
        this.currentQuery = query.trim();
        
        // Afficher/masquer le bouton de fermeture
        this.searchClear.style.display = this.currentQuery ? 'block' : 'none';
        
        if (this.currentQuery.length === 0) {
            this.hideSuggestions();
            this.hideSearchResults();
            return;
        }

        if (this.currentQuery.length < 2) {
            return;
        }

        // Debounce pour éviter trop de requêtes
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            this.performSearch(this.currentQuery);
        }, 300);

        // Afficher les suggestions
        this.showSuggestions();
    }

    async performSearch(query) {
        if (!query || query.length < 2) return;

        this.showSearchLoading();
        this.hideSearchEmpty();

        try {
            // Vérifier si tmdbService est disponible
            if (typeof tmdbService === 'undefined') {
                console.warn('⚠️ tmdbService non disponible, recherche locale');
                this.performLocalSearch(query);
                return;
            }

            // Recherche avec l'API TMDB
            const results = await tmdbService.searchContent(query, 1);
            
            this.currentResults = {
                movies: results.movies || [],
                tvShows: results.tvShows || [],
                all: [...(results.movies || []), ...(results.tvShows || [])]
            };

            this.displaySearchResults();
            this.updateSearchCount();

        } catch (error) {
            console.error('❌ Erreur lors de la recherche:', error);
            this.showSearchError();
        } finally {
            this.hideSearchLoading();
        }
    }

    performLocalSearch(query) {
        // Recherche locale dans les données existantes
        const allContent = [
            ...(window.netflixContent?.movies || []),
            ...(window.netflixContent?.series || []),
            ...(window.netflixContent?.trending || [])
        ];

        const filteredContent = allContent.filter(item => 
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase()) ||
            item.genre.some(genre => genre.toLowerCase().includes(query.toLowerCase()))
        );

        this.currentResults = {
            movies: filteredContent.filter(item => item.category === 'movies'),
            tvShows: filteredContent.filter(item => item.category === 'series'),
            all: filteredContent
        };

        this.displaySearchResults();
        this.updateSearchCount();
    }

    displaySearchResults() {
        const results = this.currentResults[this.currentTab] || this.currentResults.all;
        
        if (results.length === 0) {
            this.showSearchEmpty();
            return;
        }

        this.searchResultsGrid.innerHTML = results.map(item => 
            this.createSearchResultCard(item)
        ).join('');

        // Ajouter les event listeners aux nouvelles cartes
        this.addSearchResultEventListeners();
        
        this.showSearchResults();
    }

    createSearchResultCard(item) {
        const title = item.title || item.name || 'Titre inconnu';
        const imageUrl = item.image || (item.tmdbData ? 
            `https://image.tmdb.org/t/p/w500${item.tmdbData.poster_path}` : 
            'https://via.placeholder.com/200x300/333/fff?text=No+Image'
        );
        const year = item.year || (item.tmdbData ? 
            new Date(item.tmdbData.release_date || item.tmdbData.first_air_date).getFullYear() : 
            'N/A'
        );
        const rating = item.rating || (item.tmdbData ? 
            (item.tmdbData.adult ? 'R' : 'PG-13') : 
            'N/A'
        );
        const genres = item.genre || item.genres || [];

        return `
            <div class="search-result-card" data-movie-id="${item.id}" data-category="${item.category}">
                <div class="search-result-card__image">
                    <img src="${imageUrl}" alt="${title}" loading="lazy" 
                         onerror="this.src='https://via.placeholder.com/200x300/333/fff?text=No+Image'">
                </div>
                <div class="search-result-card__content">
                    <h3 class="search-result-card__title">${title}</h3>
                    <div class="search-result-card__meta">
                        <span class="search-result-card__year">${year}</span>
                        <span class="search-result-card__rating">${rating}</span>
                        <span class="search-result-card__type">${item.category === 'movies' ? 'Film' : 'Série'}</span>
                    </div>
                    <div class="search-result-card__genres">
                        ${genres.slice(0, 3).map(genre => 
                            `<span class="genre-tag">${genre}</span>`
                        ).join('')}
                    </div>
                    <p class="search-result-card__description">${item.description.substring(0, 100)}...</p>
                </div>
                <div class="search-result-card__actions">
                    <button class="search-result-card__btn search-result-card__btn--primary" 
                            onclick="launchMovie(${item.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                        Lancer
                    </button>
                    <button class="search-result-card__btn search-result-card__btn--secondary" 
                            onclick="addToMyList(${item.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                        </svg>
                        Ma Liste
                    </button>
                </div>
            </div>
        `;
    }

    addSearchResultEventListeners() {
        const cards = this.searchResultsGrid.querySelectorAll('.search-result-card');
        
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const movieId = card.dataset.movieId;
                const movie = this.getContentById(parseInt(movieId));
                
                if (movie) {
                    showMoviePreview(movie);
                }
            });
        });
    }

    getContentById(id) {
        // Chercher dans les résultats actuels
        const allResults = [...this.currentResults.movies, ...this.currentResults.tvShows];
        let found = allResults.find(item => item.id === id);
        
        if (found) return found;
        
        // Chercher dans les données globales si disponibles
        if (window.netflixContent) {
            const allContent = [
                ...window.netflixContent.movies,
                ...window.netflixContent.series,
                ...window.netflixContent.trending
            ];
            return allContent.find(item => item.id === id);
        }
        
        return null;
    }

    switchTab(tab) {
        this.currentTab = tab;
        
        // Mettre à jour l'état des tabs
        this.searchTabs.forEach(t => t.classList.remove('active'));
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
        
        // Afficher les résultats pour le tab sélectionné
        this.displaySearchResults();
    }

    updateSearchCount() {
        const count = this.currentResults[this.currentTab]?.length || 0;
        this.searchCount.textContent = `${count} résultat${count > 1 ? 's' : ''}`;
    }

    showSearchResults() {
        this.searchResults.style.display = 'block';
        this.mainContent.style.display = 'none';
        this.isSearchActive = true;
    }

    hideSearchResults() {
        this.searchResults.style.display = 'none';
        this.mainContent.style.display = 'block';
        this.isSearchActive = false;
    }

    showSearchLoading() {
        this.searchLoading.style.display = 'flex';
        this.searchResultsGrid.style.display = 'none';
    }

    hideSearchLoading() {
        this.searchLoading.style.display = 'none';
        this.searchResultsGrid.style.display = 'grid';
    }

    showSearchEmpty() {
        this.searchEmpty.style.display = 'flex';
        this.searchResultsGrid.style.display = 'none';
    }

    hideSearchEmpty() {
        this.searchEmpty.style.display = 'none';
        this.searchResultsGrid.style.display = 'grid';
    }

    showSearchError() {
        this.searchEmpty.innerHTML = `
            <div class="empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <h3>Erreur de recherche</h3>
                <p>Impossible de charger les résultats. Veuillez réessayer.</p>
            </div>
        `;
        this.showSearchEmpty();
    }

    showSuggestions() {
        // Implémentation simple des suggestions
        // Dans une version plus avancée, on pourrait utiliser l'API TMDB pour les suggestions
        if (this.searchSuggestions) {
            this.searchSuggestions.innerHTML = `
                <div class="suggestion-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                    <span>Rechercher "${this.currentQuery}"</span>
                </div>
            `;
            this.searchSuggestions.style.display = 'block';
        }
    }

    hideSuggestions() {
        if (this.searchSuggestions) {
            this.searchSuggestions.style.display = 'none';
        }
    }

    toggleSearchBar() {
        this.searchBar.classList.toggle('active');
        if (this.searchBar.classList.contains('active')) {
            this.searchInput.focus();
        } else {
            this.clearSearch();
        }
    }

    clearSearch() {
        this.searchInput.value = '';
        this.currentQuery = '';
        this.searchClear.style.display = 'none';
        this.hideSuggestions();
        this.hideSearchResults();
        this.searchBar.classList.remove('active');
    }
}

// ========================================
// INITIALISATION
// ========================================

// Initialiser le gestionnaire de recherche quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    // Vérifier si on est sur la page d'accueil
    if (window.location.pathname === '/' || 
        window.location.pathname.endsWith('index.html') || 
        window.location.pathname.endsWith('home.html')) {
        
        // Attendre que les autres scripts soient chargés
        setTimeout(() => {
            window.searchManager = new SearchManager();
        }, 100);
    }
});

// Exporter pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SearchManager };
} else {
    window.SearchManager = SearchManager;
}
