/* ========================================
   STREAMFLIX - PAGE MA LISTE
   ======================================== */

// ========================================
// VARIABLES GLOBALES
// ========================================

let myListContent = [];
let selectedItems = new Set();
let currentFilter = 'all';
let currentSort = 'recent';

// ========================================
// INITIALISATION
// ========================================

document.addEventListener('DOMContentLoaded', async () => {
    await loadMyListContent();
    initializeEventListeners();
    updateStats();
    console.log('Page Ma Liste initialisée!');
});

// ========================================
// CHARGEMENT DU CONTENU
// ========================================

async function loadMyListContent() {
    console.log('📋 Chargement de Ma Liste avec API TMDB...');
    
    const myListIds = JSON.parse(localStorage.getItem('streamflix-my-list') || '[]');
    
    if (myListIds.length === 0) {
        showEmptyState();
        return;
    }
    
    try {
        // Vérifier si tmdbService est disponible
        if (typeof tmdbService === 'undefined') {
            console.warn('⚠️ tmdbService non disponible, utilisation du contenu local');
            loadMyListContentLocal(myListIds);
            return;
        }
        
        // Charger les détails complets pour chaque élément de la liste
        const contentPromises = myListIds.map(async (id) => {
            try {
                if (id < 10000) {
                    // C'est un film TMDB
                    return await tmdbService.getMovieDetails(id);
                } else {
                    // C'est une série TMDB
                    return await tmdbService.getTVShowDetails(id - 10000);
                }
            } catch (error) {
                console.error(`Erreur lors du chargement de l'élément ${id}:`, error);
                // Fallback vers les données locales
                const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
                return allContent.find(item => item.id === id);
            }
        });
        
        const loadedContent = await Promise.all(contentPromises);
        myListContent = loadedContent.filter(item => item !== null && item !== undefined);
        
        console.log(`✅ Ma Liste chargée: ${myListContent.length} éléments`);
        
    } catch (error) {
        console.error('❌ Erreur lors du chargement de Ma Liste:', error);
        // Fallback vers le contenu local
        loadMyListContentLocal(myListIds);
        return;
    }
    
    renderMyListGrid();
    updateStats();
}

/**
 * Charge Ma Liste avec les données locales (fallback)
 */
function loadMyListContentLocal(myListIds) {
    console.log('📺 Chargement de Ma Liste local...');
    
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    myListContent = allContent.filter(item => myListIds.includes(item.id));
    
    renderMyListGrid();
    updateStats();
}

function renderMyListGrid() {
    const grid = document.getElementById('ma-liste-grid');
    const emptyState = document.getElementById('empty-state');
    
    if (myListContent.length === 0) {
        showEmptyState();
        return;
    }
    
    hideEmptyState();
    
    // Filtrer et trier le contenu
    let filteredContent = filterContent(myListContent);
    filteredContent = sortContent(filteredContent);
    
    grid.innerHTML = filteredContent.map(item => createMyListItem(item)).join('');
    
    // Ajouter les event listeners
    addMyListItemEventListeners();
}

function filterContent(content) {
    switch (currentFilter) {
        case 'movies':
            return content.filter(item => item.type === 'film');
        case 'series':
            return content.filter(item => item.type === 'série');
        case 'recent':
            return content.sort((a, b) => b.year - a.year).slice(0, 10);
        default:
            return content;
    }
}

function sortContent(content) {
    switch (currentSort) {
        case 'recent':
            return content.sort((a, b) => b.year - a.year);
        case 'oldest':
            return content.sort((a, b) => a.year - b.year);
        case 'title':
            return content.sort((a, b) => a.title.localeCompare(b.title));
        case 'rating':
            return content.sort((a, b) => b.rating - a.rating);
        case 'year':
            return content.sort((a, b) => b.year - a.year);
        default:
            return content;
    }
}

function createMyListItem(content) {
    const isSelected = selectedItems.has(content.id);
    
    // Gérer les données TMDB
    const imageUrl = content.image || (content.tmdbData ? `https://image.tmdb.org/t/p/w500${content.tmdbData.poster_path}` : 'https://via.placeholder.com/200x300/333/fff?text=No+Image');
    const title = content.title || content.name || 'Titre inconnu';
    const year = content.year || (content.tmdbData ? new Date(content.tmdbData.release_date || content.tmdbData.first_air_date).getFullYear() : 'N/A');
    const rating = content.rating || (content.tmdbData ? (content.tmdbData.adult ? 'R' : 'PG-13') : 'N/A');
    const type = content.type || (content.category === 'movies' ? 'Film' : 'Série');
    
    return `
        <div class="ma-liste-item ${isSelected ? 'selected' : ''}" data-movie-id="${content.id}">
            <div class="ma-liste-item__checkbox ${isSelected ? 'checked' : ''}" data-movie-id="${content.id}"></div>
            <div class="ma-liste-item__image">
                <img src="${imageUrl}" alt="${title}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x300/333/fff?text=No+Image'">
                <div class="ma-liste-item__overlay">
                    <button class="ma-liste-play-btn" data-movie-id="${content.id}">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="ma-liste-item__info">
                <h3 class="ma-liste-item__title">${title}</h3>
                <div class="ma-liste-item__meta">
                    <span class="ma-liste-item__rating">${rating}</span>
                    <span class="ma-liste-item__year">${year}</span>
                    <span class="ma-liste-item__type">${type}</span>
                </div>
                <div class="ma-liste-item__actions">
                    <button class="ma-liste-action-btn" onclick="window.location.href='movie-detail.html?id=${content.id}'">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                        </svg>
                        Détails
                    </button>
                    <button class="ma-liste-action-btn remove" onclick="removeFromMyList(${content.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                        </svg>
                        Retirer
                    </button>
                </div>
            </div>
        </div>
    `;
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
    
    // Filtres
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderMyListGrid();
        });
    });
    
    // Tri
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderMyListGrid();
        });
    }
    
    // Actions en lot
    const selectAllBtn = document.getElementById('select-all-btn');
    const deselectAllBtn = document.getElementById('deselect-all-btn');
    const removeSelectedBtn = document.getElementById('remove-selected-btn');
    
    if (selectAllBtn) {
        selectAllBtn.addEventListener('click', selectAllItems);
    }
    
    if (deselectAllBtn) {
        deselectAllBtn.addEventListener('click', deselectAllItems);
    }
    
    if (removeSelectedBtn) {
        removeSelectedBtn.addEventListener('click', removeSelectedItems);
    }
}

function addMyListItemEventListeners() {
    const items = document.querySelectorAll('.ma-liste-item');
    const checkboxes = document.querySelectorAll('.ma-liste-item__checkbox');
    const playBtns = document.querySelectorAll('.ma-liste-play-btn');
    
    // Clic sur les cartes
    items.forEach(item => {
        item.addEventListener('click', (e) => {
            // Ne pas déclencher si on clique sur un bouton
            if (!e.target.closest('.ma-liste-action-btn') && !e.target.closest('.ma-liste-play-btn')) {
                const movieId = parseInt(item.dataset.movieId);
                toggleItemSelection(movieId);
            }
        });
    });
    
    // Clic sur les checkboxes
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('click', (e) => {
            e.stopPropagation();
            const movieId = parseInt(checkbox.dataset.movieId);
            toggleItemSelection(movieId);
        });
    });
    
    // Boutons de lecture
    playBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const movieId = parseInt(btn.dataset.movieId);
            const movie = getContentById(movieId);
            if (movie) {
                showQuickPlayModal(movie);
            }
        });
    });
}

// ========================================
// GESTION DE LA SÉLECTION
// ========================================

function toggleItemSelection(movieId) {
    if (selectedItems.has(movieId)) {
        selectedItems.delete(movieId);
    } else {
        selectedItems.add(movieId);
    }
    
    updateItemSelection(movieId);
    updateBulkActions();
}

function updateItemSelection(movieId) {
    const item = document.querySelector(`[data-movie-id="${movieId}"]`);
    const checkbox = item.querySelector('.ma-liste-item__checkbox');
    
    if (selectedItems.has(movieId)) {
        item.classList.add('selected');
        checkbox.classList.add('checked');
    } else {
        item.classList.remove('selected');
        checkbox.classList.remove('checked');
    }
}

function selectAllItems() {
    const visibleItems = document.querySelectorAll('.ma-liste-item');
    visibleItems.forEach(item => {
        const movieId = parseInt(item.dataset.movieId);
        selectedItems.add(movieId);
        updateItemSelection(movieId);
    });
    updateBulkActions();
}

function deselectAllItems() {
    selectedItems.clear();
    const items = document.querySelectorAll('.ma-liste-item');
    items.forEach(item => {
        const movieId = parseInt(item.dataset.movieId);
        updateItemSelection(movieId);
    });
    updateBulkActions();
}

function updateBulkActions() {
    const bulkActions = document.getElementById('bulk-actions');
    const selectedCount = document.getElementById('selected-count');
    
    if (selectedItems.size > 0) {
        bulkActions.style.display = 'block';
        selectedCount.textContent = selectedItems.size;
    } else {
        bulkActions.style.display = 'none';
    }
}

function removeSelectedItems() {
    if (selectedItems.size === 0) return;
    
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${selectedItems.size} élément(s) de votre liste ?`)) {
        const myList = JSON.parse(localStorage.getItem('streamflix-my-list') || '[]');
        const newList = myList.filter(id => !selectedItems.has(id));
        localStorage.setItem('streamflix-my-list', JSON.stringify(newList));
        
        selectedItems.clear();
        loadMyListContent();
        showNotification(`${selectedItems.size} élément(s) supprimé(s)`);
    }
}

// ========================================
// GESTION DE MA LISTE
// ========================================

function removeFromMyList(movieId) {
    if (confirm('Êtes-vous sûr de vouloir retirer cet élément de votre liste ?')) {
        const myList = JSON.parse(localStorage.getItem('streamflix-my-list') || '[]');
        const newList = myList.filter(id => id !== movieId);
        localStorage.setItem('streamflix-my-list', JSON.stringify(newList));
        
        loadMyListContent();
        showNotification('Élément retiré de votre liste');
    }
}

// ========================================
// STATISTIQUES
// ========================================

function updateStats() {
    const totalItems = document.getElementById('total-items');
    const totalMovies = document.getElementById('total-movies');
    const totalSeries = document.getElementById('total-series');
    
    const movies = myListContent.filter(item => item.type === 'film');
    const series = myListContent.filter(item => item.type === 'série');
    
    if (totalItems) totalItems.textContent = myListContent.length;
    if (totalMovies) totalMovies.textContent = movies.length;
    if (totalSeries) totalSeries.textContent = series.length;
}

// ========================================
// ÉTAT VIDE
// ========================================

function showEmptyState() {
    const emptyState = document.getElementById('empty-state');
    const grid = document.getElementById('ma-liste-grid');
    
    if (emptyState) emptyState.style.display = 'block';
    if (grid) grid.style.display = 'none';
}

function hideEmptyState() {
    const emptyState = document.getElementById('empty-state');
    const grid = document.getElementById('ma-liste-grid');
    
    if (emptyState) emptyState.style.display = 'none';
    if (grid) grid.style.display = 'grid';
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
                <button class="btn btn--secondary" onclick="removeFromMyList(${movie.id})">
                    Retirer de Ma Liste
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
    showNotification('Une erreur est survenue. Veuillez réessayer.');
});
