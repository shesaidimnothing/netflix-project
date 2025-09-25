/* ========================================
   STREAMFLIX - PAGE DÉTAIL FILM/SÉRIE
   ======================================== */

// ========================================
// VARIABLES GLOBALES
// ========================================

let currentMovie = null;
const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get('id');

// ========================================
// INITIALISATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    if (movieId) {
        loadMovieDetails(movieId);
    } else {
        // Rediriger vers la page d'accueil si pas d'ID
        window.location.href = 'index.html';
    }
    
    initializeEventListeners();
});

// ========================================
// CHARGEMENT DES DÉTAILS DU FILM
// ========================================

async function loadMovieDetails(id) {
    // Afficher le loading
    showLoadingState();
    
    try {
        let movie = null;
        
        // Essayer de récupérer depuis TMDB d'abord
        if (id < 10000) {
            // C'est un film TMDB
            movie = await tmdbService.getMovieDetails(parseInt(id));
        } else {
            // C'est une série TMDB
            movie = await tmdbService.getTVShowDetails(parseInt(id) - 10000);
        }
        
        // Si pas trouvé dans TMDB, essayer les données locales
        if (!movie) {
            movie = getContentById(parseInt(id));
        }
        
        if (movie) {
            currentMovie = movie;
            await populateMovieDetails(movie);
            loadSimilarContent(movie);
            hideLoadingState();
        } else {
            // Film non trouvé, rediriger
            window.location.href = 'home.html';
        }
    } catch (error) {
        console.error('Erreur lors du chargement du film:', error);
        // Fallback vers les données locales
        const movie = getContentById(parseInt(id));
        if (movie) {
            currentMovie = movie;
            await populateMovieDetails(movie);
            loadSimilarContent(movie);
        } else {
            window.location.href = 'home.html';
        }
        hideLoadingState();
    }
}

async function populateMovieDetails(movie) {
    // Mise à jour du titre de la page
    document.title = `${movie.title} - StreamFlix`;
    
    // Hero section
    const heroImage = document.getElementById('hero-image');
    const movieTitle = document.getElementById('movie-title');
    const movieDescription = document.getElementById('movie-description');
    const year = document.getElementById('year');
    const duration = document.getElementById('duration');
    const maturityRating = document.getElementById('maturity-rating');
    const netflixOriginal = document.getElementById('netflix-original');
    const genres = document.getElementById('genres');
    
    // Images
    if (heroImage) {
        heroImage.src = movie.heroImage;
        heroImage.alt = movie.title;
    }
    
    // Titre
    if (movieTitle) {
        movieTitle.textContent = movie.title;
    }
    
    // Description
    if (movieDescription) {
        movieDescription.textContent = movie.description;
    }
    
    // Meta informations
    if (year) year.textContent = movie.year;
    if (duration) duration.textContent = movie.duration;
    if (maturityRating) maturityRating.textContent = movie.maturityRating;
    
    // Netflix Original
    if (netflixOriginal) {
        if (movie.isNetflixOriginal) {
            netflixOriginal.style.display = 'inline-block';
        } else {
            netflixOriginal.style.display = 'none';
        }
    }
    
    // Genres
    if (genres) {
        genres.innerHTML = movie.genre.map(genre => 
            `<span class="genre-tag">${genre}</span>`
        ).join('');
    }
    
    // Mettre à jour le bouton de lecture selon le type
    updatePlayButton(movie);
    
    // Afficher la section épisodes pour les séries
    if (movie.type === 'série') {
        showEpisodesSection(movie);
    }
    
    // Détails techniques
    updateTechnicalDetails(movie);
    
    // Cast & Crew
    updateCastAndCrew(movie);
    
    // Synopsis
    updateSynopsis(movie);
}

function updateTechnicalDetails(movie) {
    const rating = document.getElementById('rating');
    const durationDetail = document.getElementById('duration-detail');
    const languages = document.getElementById('languages');
    const maturityDetail = document.getElementById('maturity-detail');
    
    if (rating) rating.textContent = movie.rating;
    if (durationDetail) durationDetail.textContent = movie.duration;
    if (languages) languages.textContent = movie.languages.join(', ');
    if (maturityDetail) maturityDetail.textContent = movie.maturityRating;
    
    // Mise à jour des étoiles
    updateStarRating(movie.rating);
}

function updateStarRating(rating) {
    const stars = document.querySelectorAll('.star');
    const numStars = Math.round(rating / 2); // Convertir sur 5 étoiles
    
    stars.forEach((star, index) => {
        if (index < numStars) {
            star.style.color = 'var(--accent-gold)';
        } else {
            star.style.color = 'var(--text-muted)';
        }
    });
}

function updateCastAndCrew(movie) {
    const director = document.getElementById('director');
    const cast = document.getElementById('cast');
    
    if (director) director.textContent = movie.director;
    if (cast) cast.textContent = movie.cast.join(', ');
}

function updateSynopsis(movie) {
    const synopsis = document.getElementById('synopsis');
    if (synopsis) {
        synopsis.textContent = movie.longDescription;
    }
}

// ========================================
// CONTENU SIMILAIRE
// ========================================

function loadSimilarContent(movie) {
    const similarContent = document.getElementById('similar-content');
    if (!similarContent) return;
    
    // Trouver du contenu similaire basé sur le genre
    const similarMovies = findSimilarContent(movie);
    
    similarContent.innerHTML = similarMovies.map(movie => `
        <div class="similar-movie-card" data-movie-id="${movie.id}">
            <div class="similar-movie-card__image">
                <img src="${movie.image}" alt="${movie.title}" loading="lazy">
                <div class="similar-movie-card__overlay">
                    <button class="similar-play-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="similar-movie-card__info">
                <h3 class="similar-movie-card__title">${movie.title}</h3>
                <div class="similar-movie-card__meta">
                    <span class="rating">${movie.rating}</span>
                    <span class="year">${movie.year}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    // Ajouter les event listeners pour les cartes similaires
    addSimilarContentEventListeners();
}

function findSimilarContent(movie) {
    const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
    
    // Filtrer le contenu similaire basé sur le genre et exclure le film actuel
    const similar = allContent
        .filter(item => 
            item.id !== movie.id && 
            item.genre.some(genre => movie.genre.includes(genre))
        )
        .slice(0, 6); // Limiter à 6 éléments
    
    return similar;
}

function addSimilarContentEventListeners() {
    const similarCards = document.querySelectorAll('.similar-movie-card');
    
    similarCards.forEach(card => {
        card.addEventListener('click', () => {
            const movieId = card.dataset.movieId;
            window.location.href = `movie-detail.html?id=${movieId}`;
        });
    });
}

// ========================================
// FONCTIONS DE MISE À JOUR
// ========================================

function updatePlayButton(movie) {
    const playBtn = document.getElementById('play-btn');
    if (playBtn) {
        if (movie.type === 'série') {
            playBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                </svg>
                Ép. suivant
            `;
        } else {
            playBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                </svg>
                Lecture
            `;
        }
    }
}

function showEpisodesSection(movie) {
    const episodesSection = document.getElementById('episodes-section');
    if (episodesSection) {
        episodesSection.style.display = 'block';
        loadEpisodes(movie);
    }
}

function loadEpisodes(movie) {
    // Générer des épisodes fictifs pour la démonstration
    const episodes = generateEpisodes(movie);
    const episodesList = document.getElementById('episodes-list');
    const seasonSelect = document.getElementById('season-select');
    
    if (episodesList) {
        episodesList.innerHTML = episodes.map((episode, index) => `
            <div class="episode-item" data-episode="${index + 1}">
                <div class="episode-number">${index + 1}</div>
                <div class="episode-thumbnail">
                    <img src="${episode.thumbnail}" alt="${episode.title}" loading="lazy">
                </div>
                <div class="episode-info">
                    <h3 class="episode-title">${episode.title}</h3>
                    <div class="episode-duration">${episode.duration}</div>
                    <p class="episode-description">${episode.description}</p>
                </div>
                <button class="episode-play-btn" data-episode="${index + 1}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                </button>
            </div>
        `).join('');
        
        // Ajouter les event listeners pour les épisodes
        addEpisodesEventListeners();
    }
    
    // Générer les options de saisons
    if (seasonSelect) {
        const seasons = Math.ceil(episodes.length / 8); // 8 épisodes par saison
        seasonSelect.innerHTML = '';
        for (let i = 1; i <= seasons; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `Saison ${i}`;
            seasonSelect.appendChild(option);
        }
        
        seasonSelect.addEventListener('change', (e) => {
            loadEpisodesForSeason(movie, parseInt(e.target.value));
        });
    }
}

function generateEpisodes(movie) {
    const episodeTitles = [
        "Le Commencement",
        "Les Premiers Pas",
        "La Révélation",
        "Le Tournant",
        "L'Alliance",
        "La Confrontation",
        "Le Sacrifice",
        "La Victoire",
        "La Nouvelle Ère",
        "L'Ultime Défi",
        "La Fin du Commencement",
        "Un Nouveau Départ"
    ];
    
    const descriptions = [
        "L'histoire commence avec une découverte surprenante qui va changer la vie de nos héros.",
        "Les personnages principaux se rencontrent pour la première fois dans des circonstances inattendues.",
        "Une révélation majeure bouleverse tout ce que nous pensions savoir sur l'intrigue.",
        "L'action s'intensifie alors que nos héros font face à leur plus grand défi.",
        "Une alliance improbable se forme pour faire face à un ennemi commun.",
        "La confrontation finale approche et les tensions montent entre les personnages.",
        "Un sacrifice nécessaire doit être fait pour sauver ce qui compte le plus.",
        "La victoire est en vue mais à quel prix pour nos héros ?",
        "Une nouvelle ère commence avec de nouveaux défis à relever.",
        "L'ultime défi mettra à l'épreuve la détermination de nos personnages.",
        "La fin de cette aventure marque le début de quelque chose de plus grand.",
        "Un nouveau départ s'offre à nos héros avec de nouvelles possibilités."
    ];
    
    return episodeTitles.slice(0, 8).map((title, index) => ({
        title,
        duration: `${Math.floor(Math.random() * 30) + 25} min`,
        description: descriptions[index],
        thumbnail: movie.image
    }));
}

function loadEpisodesForSeason(movie, season) {
    // Simuler le chargement d'épisodes pour une saison spécifique
    const episodes = generateEpisodes(movie);
    const episodesList = document.getElementById('episodes-list');
    
    if (episodesList) {
        episodesList.innerHTML = episodes.map((episode, index) => `
            <div class="episode-item" data-episode="${index + 1}">
                <div class="episode-number">${index + 1}</div>
                <div class="episode-thumbnail">
                    <img src="${episode.thumbnail}" alt="${episode.title}" loading="lazy">
                </div>
                <div class="episode-info">
                    <h3 class="episode-title">${episode.title}</h3>
                    <div class="episode-duration">${episode.duration}</div>
                    <p class="episode-description">${episode.description}</p>
                </div>
                <button class="episode-play-btn" data-episode="${index + 1}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                </button>
            </div>
        `).join('');
        
        addEpisodesEventListeners();
    }
}

function addEpisodesEventListeners() {
    const episodeItems = document.querySelectorAll('.episode-item');
    const episodePlayBtns = document.querySelectorAll('.episode-play-btn');
    
    episodeItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (!e.target.closest('.episode-play-btn')) {
                const episodeNumber = item.dataset.episode;
                showEpisodeModal(episodeNumber);
            }
        });
    });
    
    episodePlayBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const episodeNumber = btn.dataset.episode;
            showEpisodeModal(episodeNumber);
        });
    });
}

function showEpisodeModal(episodeNumber) {
    const modal = document.createElement('div');
    modal.className = 'episode-modal';
    modal.innerHTML = `
        <div class="episode-modal__backdrop"></div>
        <div class="episode-modal__content">
            <div class="episode-modal__header">
                <h3>Épisode ${episodeNumber}</h3>
                <button class="episode-modal__close">&times;</button>
            </div>
            <div class="episode-modal__video">
                <video controls autoplay>
                    <source src="${currentMovie.trailer}" type="video/mp4">
                    Votre navigateur ne supporte pas la lecture vidéo.
                </video>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Event listeners pour fermer la modal
    const closeBtn = modal.querySelector('.episode-modal__close');
    const backdrop = modal.querySelector('.episode-modal__backdrop');
    
    closeBtn.addEventListener('click', closeEpisodeModal);
    backdrop.addEventListener('click', closeEpisodeModal);
    
    // Fermer avec Escape
    document.addEventListener('keydown', handleEpisodeModalKeydown);
}

function closeEpisodeModal() {
    const modal = document.querySelector('.episode-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleEpisodeModalKeydown);
    }
}

function handleEpisodeModalKeydown(e) {
    if (e.key === 'Escape') {
        closeEpisodeModal();
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

function initializeEventListeners() {
    // Bouton lecture
    const playBtn = document.getElementById('play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', handlePlayClick);
    }
    
    // Bouton ajouter à la liste
    const addToListBtn = document.getElementById('add-to-list-btn');
    if (addToListBtn) {
        addToListBtn.addEventListener('click', handleAddToListClick);
    }
    
    // Bouton like
    const likeBtn = document.getElementById('like-btn');
    if (likeBtn) {
        likeBtn.addEventListener('click', handleLikeClick);
    }
    
    // Bouton son
    const soundBtn = document.getElementById('sound-btn');
    if (soundBtn) {
        soundBtn.addEventListener('click', handleSoundClick);
    }
    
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

function handlePlayClick() {
    if (currentMovie) {
        // Simuler la lecture
        showPlayModal();
        trackEvent('Video', 'Play', currentMovie.title);
    }
}

function handleAddToListClick() {
    if (currentMovie) {
        // Simuler l'ajout à la liste
        const btn = document.getElementById('add-to-list-btn');
        btn.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
            Ajouté
        `;
        btn.classList.add('added');
        
        // Sauvegarder dans localStorage
        const myList = JSON.parse(localStorage.getItem('streamflix-my-list') || '[]');
        if (!myList.includes(currentMovie.id)) {
            myList.push(currentMovie.id);
            localStorage.setItem('streamflix-my-list', JSON.stringify(myList));
        }
        
        trackEvent('User Action', 'Add to List', currentMovie.title);
    }
}

function handleLikeClick() {
    if (currentMovie) {
        const likeBtn = document.getElementById('like-btn');
        const isLiked = likeBtn.classList.contains('liked');
        
        if (isLiked) {
            likeBtn.classList.remove('liked');
            likeBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                </svg>
            `;
            showNotification('Retiré des favoris');
        } else {
            likeBtn.classList.add('liked');
            likeBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                </svg>
            `;
            showNotification('Ajouté aux favoris');
        }
        
        trackEvent('User Action', isLiked ? 'Unlike' : 'Like', currentMovie.title);
    }
}

function handleSoundClick() {
    if (currentMovie) {
        const soundBtn = document.getElementById('sound-btn');
        const isMuted = soundBtn.classList.contains('muted');
        
        if (isMuted) {
            soundBtn.classList.remove('muted');
            soundBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
            `;
            showNotification('Son activé');
        } else {
            soundBtn.classList.add('muted');
            soundBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                </svg>
            `;
            showNotification('Son désactivé');
        }
        
        trackEvent('User Action', isMuted ? 'Unmute' : 'Mute', currentMovie.title);
    }
}

// ========================================
// MODAL DE LECTURE
// ========================================

function showPlayModal() {
    const modal = document.createElement('div');
    modal.className = 'play-modal';
    modal.innerHTML = `
        <div class="play-modal__backdrop"></div>
        <div class="play-modal__content">
            <div class="play-modal__header">
                <h3>${currentMovie.title}</h3>
                <button class="play-modal__close">&times;</button>
            </div>
            <div class="play-modal__video">
                <video controls autoplay>
                    <source src="${currentMovie.trailer}" type="video/mp4">
                    Votre navigateur ne supporte pas la lecture vidéo.
                </video>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Event listeners pour fermer la modal
    const closeBtn = modal.querySelector('.play-modal__close');
    const backdrop = modal.querySelector('.play-modal__backdrop');
    
    closeBtn.addEventListener('click', closePlayModal);
    backdrop.addEventListener('click', closePlayModal);
    
    // Fermer avec Escape
    document.addEventListener('keydown', handleModalKeydown);
}

function closePlayModal() {
    const modal = document.querySelector('.play-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleModalKeydown);
    }
}

function handleModalKeydown(e) {
    if (e.key === 'Escape') {
        closePlayModal();
    }
}

// ========================================
// ÉTATS DE CHARGEMENT
// ========================================

function showLoadingState() {
    const loadingHTML = `
        <div class="movie-detail-loading">
            <div class="loading-spinner"></div>
        </div>
    `;
    document.body.innerHTML = loadingHTML;
}

function hideLoadingState() {
    // Le contenu sera chargé par populateMovieDetails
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

// ========================================
// CSS POUR LA MODAL (ajouté dynamiquement)
// ========================================

const modalStyles = `
<style>
.play-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
}

.play-modal__backdrop {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
}

.play-modal__content {
    position: relative;
    width: 90%;
    max-width: 1200px;
    background: var(--bg-secondary);
    border-radius: 12px;
    overflow: hidden;
    animation: scaleIn 0.3s ease-out;
}

.play-modal__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background: var(--bg-tertiary);
    border-bottom: 1px solid var(--border-color);
}

.play-modal__header h3 {
    color: var(--text-primary);
    margin: 0;
}

.play-modal__close {
    background: none;
    border: none;
    color: var(--text-primary);
    font-size: 2rem;
    cursor: pointer;
    padding: 0;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background-color 0.3s ease;
}

.play-modal__close:hover {
    background: var(--bg-card);
}

.play-modal__video {
    position: relative;
    width: 100%;
    height: 0;
    padding-bottom: 56.25%; /* 16:9 aspect ratio */
}

.play-modal__video video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.notification {
    animation: slideInRight 0.3s ease-out;
}

@keyframes scaleIn {
    from {
        opacity: 0;
        transform: scale(0.8);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(100px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}
</style>
`;

// Ajouter les styles de la modal au document
document.head.insertAdjacentHTML('beforeend', modalStyles);
