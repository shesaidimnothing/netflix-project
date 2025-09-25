/* ========================================
   STREAMFLIX - API CONFIGURATION
   ========================================
   
   Configuration pour l'API The Movie Database (TMDB)
   Utilisée pour récupérer les images et données des films
   
   Auteur: StreamFlix Team
   Version: 2.0
   Date: 2024
   ======================================== */

// ========================================
// CONFIGURATION API TMDB
// ========================================

const API_CONFIG = {
    // Clé API TMDB
    API_KEY: 'e4b90327227c88daac14c0bd0c1f93cd',
    
    // URL de base de l'API
    BASE_URL: 'https://api.themoviedb.org/3',
    
    // URL de base pour les images
    IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
    
    // Tailles d'images disponibles
    IMAGE_SIZES: {
        // Pour les posters (cartes de films)
        poster: {
            small: 'w185',
            medium: 'w342',
            large: 'w500',
            xlarge: 'w780',
            original: 'original'
        },
        
        // Pour les backdrops (images de fond)
        backdrop: {
            small: 'w300',
            medium: 'w780',
            large: 'w1280',
            original: 'original'
        },
        
        // Pour les profils (acteurs)
        profile: {
            small: 'w45',
            medium: 'w185',
            large: 'h632',
            original: 'original'
        }
    },
    
    // Langues supportées
    LANGUAGES: {
        'fr-FR': 'Français',
        'en-US': 'English',
        'es-ES': 'Español',
        'de-DE': 'Deutsch',
        'it-IT': 'Italiano'
    },
    
    // Région par défaut
    DEFAULT_REGION: 'FR',
    
    // Langue par défaut
    DEFAULT_LANGUAGE: 'fr-FR'
};

// ========================================
// FONCTIONS UTILITAIRES API
// ========================================

/**
 * Construit l'URL complète pour une requête API
 * @param {string} endpoint - Point de terminaison de l'API
 * @param {Object} params - Paramètres de la requête
 * @returns {string} URL complète
 */
function buildApiUrl(endpoint, params = {}) {
    const url = new URL(`${API_CONFIG.BASE_URL}${endpoint}`);
    
    // Ajouter la clé API
    url.searchParams.append('api_key', API_CONFIG.API_KEY);
    
    // Ajouter la langue par défaut
    url.searchParams.append('language', API_CONFIG.DEFAULT_LANGUAGE);
    
    // Ajouter la région par défaut
    url.searchParams.append('region', API_CONFIG.DEFAULT_REGION);
    
    // Ajouter les paramètres personnalisés
    Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
            url.searchParams.append(key, params[key]);
        }
    });
    
    return url.toString();
}

/**
 * Construit l'URL d'une image TMDB
 * @param {string} imagePath - Chemin de l'image
 * @param {string} size - Taille de l'image
 * @param {string} type - Type d'image (poster, backdrop, profile)
 * @returns {string} URL complète de l'image
 */
function buildImageUrl(imagePath, size = 'medium', type = 'poster') {
    if (!imagePath) {
        return 'https://via.placeholder.com/342x513/141414/ffffff?text=No+Image';
    }
    
    const sizeCode = API_CONFIG.IMAGE_SIZES[type][size] || API_CONFIG.IMAGE_SIZES[type].medium;
    return `${API_CONFIG.IMAGE_BASE_URL}/${sizeCode}${imagePath}`;
}

/**
 * Effectue une requête à l'API TMDB
 * @param {string} endpoint - Point de terminaison
 * @param {Object} params - Paramètres de la requête
 * @returns {Promise<Object>} Données de l'API
 */
async function fetchFromTMDB(endpoint, params = {}) {
    try {
        const url = buildApiUrl(endpoint, params);
        console.log('🌐 Requête API TMDB:', url);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Erreur API: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('✅ Données reçues:', data);
        
        return data;
    } catch (error) {
        console.error('❌ Erreur lors de la requête API:', error);
        throw error;
    }
}

// ========================================
// FONCTIONS SPÉCIFIQUES TMDB
// ========================================

/**
 * Récupère les films populaires
 * @param {number} page - Page à récupérer
 * @returns {Promise<Object>} Liste des films populaires
 */
async function getPopularMovies(page = 1) {
    return await fetchFromTMDB('/movie/popular', { page });
}

/**
 * Récupère les séries populaires
 * @param {number} page - Page à récupérer
 * @returns {Promise<Object>} Liste des séries populaires
 */
async function getPopularTVShows(page = 1) {
    return await fetchFromTMDB('/tv/popular', { page });
}

/**
 * Récupère les films tendance
 * @param {string} timeWindow - Période (day, week)
 * @returns {Promise<Object>} Liste des films tendance
 */
async function getTrendingMovies(timeWindow = 'week') {
    return await fetchFromTMDB(`/trending/movie/${timeWindow}`);
}

/**
 * Récupère les séries tendance
 * @param {string} timeWindow - Période (day, week)
 * @returns {Promise<Object>} Liste des séries tendance
 */
async function getTrendingTVShows(timeWindow = 'week') {
    return await fetchFromTMDB(`/trending/tv/${timeWindow}`);
}

/**
 * Récupère les films Netflix Originals
 * @param {number} page - Page à récupérer
 * @returns {Promise<Object>} Liste des films Netflix
 */
async function getNetflixOriginals(page = 1) {
    return await fetchFromTMDB('/discover/movie', {
        with_networks: 213, // ID du réseau Netflix
        page
    });
}

/**
 * Récupère les détails d'un film
 * @param {number} movieId - ID du film
 * @returns {Promise<Object>} Détails du film
 */
async function getMovieDetails(movieId) {
    return await fetchFromTMDB(`/movie/${movieId}`, {
        append_to_response: 'videos,credits,images,similar'
    });
}

/**
 * Récupère les détails d'une série
 * @param {number} tvId - ID de la série
 * @returns {Promise<Object>} Détails de la série
 */
async function getTVShowDetails(tvId) {
    return await fetchFromTMDB(`/tv/${tvId}`, {
        append_to_response: 'videos,credits,images,similar'
    });
}

/**
 * Recherche des films et séries
 * @param {string} query - Terme de recherche
 * @param {number} page - Page à récupérer
 * @returns {Promise<Object>} Résultats de recherche
 */
async function searchContent(query, page = 1) {
    const movieResults = await fetchFromTMDB('/search/movie', { query, page });
    const tvResults = await fetchFromTMDB('/search/tv', { query, page });
    
    return {
        movies: movieResults.results || [],
        tvShows: tvResults.results || [],
        totalResults: (movieResults.total_results || 0) + (tvResults.total_results || 0)
    };
}

// ========================================
// FONCTIONS DE CONVERSION
// ========================================

/**
 * Convertit un film TMDB en format StreamFlix
 * @param {Object} tmdbMovie - Film de l'API TMDB
 * @returns {Object} Film au format StreamFlix
 */
function convertTMDBMovieToStreamFlix(tmdbMovie) {
    return {
        id: tmdbMovie.id,
        title: tmdbMovie.title,
        description: tmdbMovie.overview || 'Aucune description disponible',
        image: buildImageUrl(tmdbMovie.poster_path, 'large', 'poster'),
        backdrop: buildImageUrl(tmdbMovie.backdrop_path, 'large', 'backdrop'),
        trailer: null, // Sera rempli par getMovieDetails si nécessaire
        genre: tmdbMovie.genre_ids ? [] : [], // Sera rempli par getMovieDetails
        year: tmdbMovie.release_date ? new Date(tmdbMovie.release_date).getFullYear() : null,
        rating: tmdbMovie.adult ? 'R' : 'PG-13',
        cast: [], // Sera rempli par getMovieDetails
        director: '', // Sera rempli par getMovieDetails
        duration: null, // Sera rempli par getMovieDetails
        languages: [API_CONFIG.LANGUAGES[API_CONFIG.DEFAULT_LANGUAGE]],
        category: 'movies',
        isNetflixOriginal: false, // Sera déterminé par la logique métier
        isTop10: false, // Sera déterminé par la logique métier
        progress: null,
        tmdbData: tmdbMovie // Données originales TMDB
    };
}

/**
 * Convertit une série TMDB en format StreamFlix
 * @param {Object} tmdbTV - Série de l'API TMDB
 * @returns {Object} Série au format StreamFlix
 */
function convertTMDBTVToStreamFlix(tmdbTV) {
    return {
        id: tmdbTV.id + 10000, // Offset pour éviter les conflits d'ID
        title: tmdbTV.name,
        description: tmdbTV.overview || 'Aucune description disponible',
        image: buildImageUrl(tmdbTV.poster_path, 'large', 'poster'),
        backdrop: buildImageUrl(tmdbTV.backdrop_path, 'large', 'backdrop'),
        trailer: null, // Sera rempli par getTVShowDetails si nécessaire
        genre: tmdbTV.genre_ids ? [] : [], // Sera rempli par getTVShowDetails
        year: tmdbTV.first_air_date ? new Date(tmdbTV.first_air_date).getFullYear() : null,
        rating: tmdbTV.adult ? 'R' : 'TV-14',
        cast: [], // Sera rempli par getTVShowDetails
        director: '', // Sera rempli par getTVShowDetails
        duration: tmdbTV.number_of_seasons ? `${tmdbTV.number_of_seasons} saison${tmdbTV.number_of_seasons > 1 ? 's' : ''}` : null,
        languages: [API_CONFIG.LANGUAGES[API_CONFIG.DEFAULT_LANGUAGE]],
        category: 'series',
        isNetflixOriginal: false, // Sera déterminé par la logique métier
        isTop10: false, // Sera déterminé par la logique métier
        progress: null,
        tmdbData: tmdbTV // Données originales TMDB
    };
}

// ========================================
// EXPORT DES FONCTIONS
// ========================================

// Exporter les fonctions pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    // Node.js
    module.exports = {
        API_CONFIG,
        buildApiUrl,
        buildImageUrl,
        fetchFromTMDB,
        getPopularMovies,
        getPopularTVShows,
        getTrendingMovies,
        getTrendingTVShows,
        getNetflixOriginals,
        getMovieDetails,
        getTVShowDetails,
        searchContent,
        convertTMDBMovieToStreamFlix,
        convertTMDBTVToStreamFlix
    };
} else {
    // Browser - les fonctions sont disponibles globalement
    window.TMDB_API = {
        API_CONFIG,
        buildApiUrl,
        buildImageUrl,
        fetchFromTMDB,
        getPopularMovies,
        getPopularTVShows,
        getTrendingMovies,
        getTrendingTVShows,
        getNetflixOriginals,
        getMovieDetails,
        getTVShowDetails,
        searchContent,
        convertTMDBMovieToStreamFlix,
        convertTMDBTVToStreamFlix
    };
}
