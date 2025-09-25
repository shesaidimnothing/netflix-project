/* ========================================
   STREAMFLIX - DEBUG TMDB API
   ========================================
   
   Script de débogage pour tester l'API TMDB
   
   Auteur: StreamFlix Team
   Version: 2.0
   Date: 2024
   ======================================== */

// ========================================
// FONCTIONS DE DÉBOGAGE
// ========================================

/**
 * Teste la configuration de l'API TMDB
 */
function debugTMDBConfig() {
    console.log('🔍 Débogage de la configuration TMDB...');
    
    // Vérifier si TMDB_API est disponible
    if (typeof TMDB_API === 'undefined') {
        console.error('❌ TMDB_API n\'est pas défini');
        return false;
    }
    
    console.log('✅ TMDB_API est disponible');
    console.log('📋 Configuration:', TMDB_API.API_CONFIG);
    
    // Vérifier si tmdbService est disponible
    if (typeof tmdbService === 'undefined') {
        console.error('❌ tmdbService n\'est pas défini');
        return false;
    }
    
    console.log('✅ tmdbService est disponible');
    console.log('📊 Statistiques du cache:', tmdbService.getCacheStats());
    
    return true;
}

/**
 * Teste une requête simple à l'API TMDB
 */
async function debugTMDBRequest() {
    console.log('🌐 Test de requête TMDB...');
    
    try {
        // Test simple avec une requête directe
        const testUrl = TMDB_API.buildApiUrl('/movie/popular', { page: 1 });
        console.log('🔗 URL de test:', testUrl);
        
        const response = await fetch(testUrl);
        console.log('📡 Réponse HTTP:', response.status, response.statusText);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('📦 Données reçues:', data);
        
        if (data.results && data.results.length > 0) {
            console.log('✅ Première image:', TMDB_API.buildImageUrl(data.results[0].poster_path, 'medium', 'poster'));
        }
        
        return true;
        
    } catch (error) {
        console.error('❌ Erreur lors du test de requête:', error);
        return false;
    }
}

/**
 * Teste le service TMDB complet
 */
async function debugTMDBService() {
    console.log('🎬 Test du service TMDB...');
    
    try {
        // Test des films populaires
        console.log('📽️ Test des films populaires...');
        const movies = await tmdbService.getPopularMovies(1);
        console.log('✅ Films populaires:', movies.length, 'films');
        
        if (movies.length > 0) {
            const firstMovie = movies[0];
            console.log('🎭 Premier film:', firstMovie.title);
            console.log('🖼️ Image:', firstMovie.image);
            console.log('📝 Description:', firstMovie.description);
        }
        
        return true;
        
    } catch (error) {
        console.error('❌ Erreur lors du test du service:', error);
        return false;
    }
}

/**
 * Lance tous les tests de débogage
 */
async function runAllDebugTests() {
    console.log('🚀 Lancement de tous les tests de débogage...');
    
    const results = {
        config: false,
        request: false,
        service: false
    };
    
    // Test 1: Configuration
    console.log('\n=== TEST 1: Configuration ===');
    results.config = debugTMDBConfig();
    
    if (!results.config) {
        console.error('❌ Configuration échouée, arrêt des tests');
        return results;
    }
    
    // Test 2: Requête directe
    console.log('\n=== TEST 2: Requête directe ===');
    results.request = await debugTMDBRequest();
    
    // Test 3: Service complet
    console.log('\n=== TEST 3: Service complet ===');
    results.service = await debugTMDBService();
    
    // Résumé
    console.log('\n=== RÉSUMÉ DES TESTS ===');
    console.log('Configuration:', results.config ? '✅' : '❌');
    console.log('Requête directe:', results.request ? '✅' : '❌');
    console.log('Service complet:', results.service ? '✅' : '❌');
    
    const allPassed = Object.values(results).every(result => result);
    console.log('Tous les tests:', allPassed ? '✅' : '❌');
    
    return results;
}

// ========================================
// EXPORT POUR UTILISATION GLOBALE
// ========================================

// Rendre les fonctions disponibles globalement
window.debugTMDB = {
    config: debugTMDBConfig,
    request: debugTMDBRequest,
    service: debugTMDBService,
    runAll: runAllDebugTests
};

// Auto-lancement si en mode debug
if (window.location.search.includes('debug=true')) {
    console.log('🔧 Mode debug activé, lancement automatique des tests...');
    setTimeout(() => {
        runAllDebugTests();
    }, 1000);
}
