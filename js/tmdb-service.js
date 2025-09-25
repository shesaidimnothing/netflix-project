/* ========================================
   STREAMFLIX - TMDB SERVICE
   ========================================
   
   Service pour récupérer les données des films et séries
   depuis l'API The Movie Database (TMDB)
   
   Auteur: StreamFlix Team
   Version: 2.0
   Date: 2024
   ======================================== */

// ========================================
// SERVICE TMDB
// ========================================

class TMDBService {
    constructor() {
        this.cache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
        this.isLoading = false;
    }

    /**
     * Vérifie si les données sont en cache et valides
     * @param {string} key - Clé du cache
     * @returns {boolean} True si les données sont valides
     */
    isCacheValid(key) {
        const cached = this.cache.get(key);
        if (!cached) return false;
        
        const now = Date.now();
        return (now - cached.timestamp) < this.cacheTimeout;
    }

    /**
     * Met en cache les données
     * @param {string} key - Clé du cache
     * @param {any} data - Données à mettre en cache
     */
    setCache(key, data) {
        this.cache.set(key, {
            data: data,
            timestamp: Date.now()
        });
    }

    /**
     * Récupère les données du cache
     * @param {string} key - Clé du cache
     * @returns {any} Données mises en cache
     */
    getCache(key) {
        const cached = this.cache.get(key);
        return cached ? cached.data : null;
    }

    /**
     * Récupère les films populaires avec cache
     * @param {number} page - Page à récupérer
     * @returns {Promise<Array>} Liste des films populaires
     */
    async getPopularMovies(page = 1) {
        const cacheKey = `popular_movies_${page}`;
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour les films populaires');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const data = await TMDB_API.getPopularMovies(page);
            const movies = data.results.map(movie => TMDB_API.convertTMDBMovieToStreamFlix(movie));
            
            this.setCache(cacheKey, movies);
            return movies;
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des films populaires:', error);
            return [];
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Récupère les séries populaires avec cache
     * @param {number} page - Page à récupérer
     * @returns {Promise<Array>} Liste des séries populaires
     */
    async getPopularTVShows(page = 1) {
        const cacheKey = `popular_tv_${page}`;
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour les séries populaires');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const data = await TMDB_API.getPopularTVShows(page);
            const tvShows = data.results.map(tv => TMDB_API.convertTMDBTVToStreamFlix(tv));
            
            this.setCache(cacheKey, tvShows);
            return tvShows;
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des séries populaires:', error);
            return [];
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Récupère les films tendance avec cache
     * @param {string} timeWindow - Période (day, week)
     * @returns {Promise<Array>} Liste des films tendance
     */
    async getTrendingMovies(timeWindow = 'week') {
        const cacheKey = `trending_movies_${timeWindow}`;
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour les films tendance');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const data = await TMDB_API.getTrendingMovies(timeWindow);
            const movies = data.results.map(movie => TMDB_API.convertTMDBMovieToStreamFlix(movie));
            
            this.setCache(cacheKey, movies);
            return movies;
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des films tendance:', error);
            return [];
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Récupère les séries tendance avec cache
     * @param {string} timeWindow - Période (day, week)
     * @returns {Promise<Array>} Liste des séries tendance
     */
    async getTrendingTVShows(timeWindow = 'week') {
        const cacheKey = `trending_tv_${timeWindow}`;
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour les séries tendance');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const data = await TMDB_API.getTrendingTVShows(timeWindow);
            const tvShows = data.results.map(tv => TMDB_API.convertTMDBTVToStreamFlix(tv));
            
            this.setCache(cacheKey, tvShows);
            return tvShows;
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des séries tendance:', error);
            return [];
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Récupère les films Netflix Originals avec cache
     * @param {number} page - Page à récupérer
     * @returns {Promise<Array>} Liste des films Netflix
     */
    async getNetflixOriginals(page = 1) {
        const cacheKey = `netflix_originals_${page}`;
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour les Netflix Originals');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const data = await TMDB_API.getNetflixOriginals(page);
            const movies = data.results.map(movie => {
                const streamFlixMovie = TMDB_API.convertTMDBMovieToStreamFlix(movie);
                streamFlixMovie.isNetflixOriginal = true;
                return streamFlixMovie;
            });
            
            this.setCache(cacheKey, movies);
            return movies;
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des Netflix Originals:', error);
            return [];
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Récupère les détails complets d'un film
     * @param {number} movieId - ID du film
     * @returns {Promise<Object>} Détails du film
     */
    async getMovieDetails(movieId) {
        const cacheKey = `movie_details_${movieId}`;
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour les détails du film');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const data = await TMDB_API.getMovieDetails(movieId);
            
            // Convertir les données TMDB en format StreamFlix
            const movie = {
                id: data.id,
                title: data.title,
                description: data.overview || 'Aucune description disponible',
                image: TMDB_API.buildImageUrl(data.poster_path, 'large', 'poster'),
                backdrop: TMDB_API.buildImageUrl(data.backdrop_path, 'large', 'backdrop'),
                trailer: this.extractTrailer(data.videos?.results || []),
                genre: data.genres?.map(genre => genre.name) || [],
                year: data.release_date ? new Date(data.release_date).getFullYear() : null,
                rating: data.adult ? 'R' : 'PG-13',
                cast: data.credits?.cast?.slice(0, 5).map(actor => actor.name) || [],
                director: data.credits?.crew?.find(person => person.job === 'Director')?.name || '',
                duration: data.runtime ? `${data.runtime} min` : null,
                languages: data.spoken_languages?.map(lang => lang.name) || ['Français'],
                category: 'movies',
                isNetflixOriginal: false,
                isTop10: false,
                progress: null,
                tmdbData: data
            };
            
            this.setCache(cacheKey, movie);
            return movie;
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des détails du film:', error);
            return null;
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Récupère les détails complets d'une série
     * @param {number} tvId - ID de la série
     * @returns {Promise<Object>} Détails de la série
     */
    async getTVShowDetails(tvId) {
        const cacheKey = `tv_details_${tvId}`;
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour les détails de la série');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const data = await TMDB_API.getTVShowDetails(tvId);
            
            // Convertir les données TMDB en format StreamFlix
            const tvShow = {
                id: data.id + 10000, // Offset pour éviter les conflits d'ID
                title: data.name,
                description: data.overview || 'Aucune description disponible',
                image: TMDB_API.buildImageUrl(data.poster_path, 'large', 'poster'),
                backdrop: TMDB_API.buildImageUrl(data.backdrop_path, 'large', 'backdrop'),
                trailer: this.extractTrailer(data.videos?.results || []),
                genre: data.genres?.map(genre => genre.name) || [],
                year: data.first_air_date ? new Date(data.first_air_date).getFullYear() : null,
                rating: data.adult ? 'R' : 'TV-14',
                cast: data.credits?.cast?.slice(0, 5).map(actor => actor.name) || [],
                director: data.created_by?.map(creator => creator.name).join(', ') || '',
                duration: data.number_of_seasons ? `${data.number_of_seasons} saison${data.number_of_seasons > 1 ? 's' : ''}` : null,
                languages: data.languages || ['Français'],
                category: 'series',
                isNetflixOriginal: false,
                isTop10: false,
                progress: null,
                tmdbData: data
            };
            
            this.setCache(cacheKey, tvShow);
            return tvShow;
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des détails de la série:', error);
            return null;
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Extrait la bande-annonce principale des vidéos
     * @param {Array} videos - Liste des vidéos
     * @returns {string|null} URL de la bande-annonce
     */
    extractTrailer(videos) {
        if (!videos || videos.length === 0) return null;
        
        // Chercher une bande-annonce en français
        let trailer = videos.find(video => 
            video.type === 'Trailer' && 
            video.site === 'YouTube' && 
            video.iso_639_1 === 'fr'
        );
        
        // Si pas de bande-annonce en français, prendre la première disponible
        if (!trailer) {
            trailer = videos.find(video => 
                video.type === 'Trailer' && 
                video.site === 'YouTube'
            );
        }
        
        return trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null;
    }

    /**
     * Recherche des films et séries
     * @param {string} query - Terme de recherche
     * @param {number} page - Page à récupérer
     * @returns {Promise<Object>} Résultats de recherche
     */
    async searchContent(query, page = 1) {
        const cacheKey = `search_${query}_${page}`;
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour la recherche');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const data = await TMDB_API.searchContent(query, page);
            
            const results = {
                movies: data.movies.map(movie => TMDB_API.convertTMDBMovieToStreamFlix(movie)),
                tvShows: data.tvShows.map(tv => TMDB_API.convertTMDBTVToStreamFlix(tv)),
                totalResults: data.totalResults
            };
            
            this.setCache(cacheKey, results);
            return results;
        } catch (error) {
            console.error('❌ Erreur lors de la recherche:', error);
            return { movies: [], tvShows: [], totalResults: 0 };
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Récupère les genres disponibles
     * @returns {Promise<Object>} Liste des genres
     */
    async getGenres() {
        const cacheKey = 'genres';
        
        if (this.isCacheValid(cacheKey)) {
            console.log('📦 Utilisation du cache pour les genres');
            return this.getCache(cacheKey);
        }

        try {
            this.isLoading = true;
            const [movieGenres, tvGenres] = await Promise.all([
                TMDB_API.fetchFromTMDB('/genre/movie/list'),
                TMDB_API.fetchFromTMDB('/genre/tv/list')
            ]);
            
            const genres = {
                movies: movieGenres.genres || [],
                tv: tvGenres.genres || []
            };
            
            this.setCache(cacheKey, genres);
            return genres;
        } catch (error) {
            console.error('❌ Erreur lors de la récupération des genres:', error);
            return { movies: [], tv: [] };
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Vide le cache
     */
    clearCache() {
        this.cache.clear();
        console.log('🗑️ Cache vidé');
    }

    /**
     * Récupère les statistiques du cache
     * @returns {Object} Statistiques du cache
     */
    getCacheStats() {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys()),
            isLoading: this.isLoading
        };
    }
}

// ========================================
// INSTANCE GLOBALE
// ========================================

// Créer une instance globale du service
const tmdbService = new TMDBService();

// Exporter pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    // Node.js
    module.exports = { TMDBService, tmdbService };
} else {
    // Browser - disponible globalement
    window.tmdbService = tmdbService;
}
