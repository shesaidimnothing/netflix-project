#!/usr/bin/env node

// ========================================
// TEST API TMDB - SCRIPT NODE.JS
// ========================================

const https = require('https');

const API_KEY = 'e4b90327227c88daac14c0bd0c1f93cd';
const BASE_URL = 'https://api.themoviedb.org/3';

function makeRequest(endpoint, params = {}) {
    return new Promise((resolve, reject) => {
        const urlParams = new URLSearchParams({
            api_key: API_KEY,
            language: 'fr-FR',
            region: 'FR',
            ...params
        });
        
        const url = `${BASE_URL}${endpoint}?${urlParams}`;
        console.log('🌐 Requête:', url);
        
        https.get(url, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                try {
                    const jsonData = JSON.parse(data);
                    resolve(jsonData);
                } catch (error) {
                    reject(new Error('Erreur de parsing JSON: ' + error.message));
                }
            });
        }).on('error', (error) => {
            reject(error);
        });
    });
}

async function testTMDBAPI() {
    console.log('🧪 Test de l\'API TMDB...\n');
    
    try {
        // Test 1: Films populaires
        console.log('📽️ Test 1: Films populaires');
        const popularMovies = await makeRequest('/movie/popular', { page: 1 });
        console.log('✅ Films populaires:', popularMovies.results.length, 'films');
        
        if (popularMovies.results.length > 0) {
            const firstMovie = popularMovies.results[0];
            console.log('🎭 Premier film:', firstMovie.title);
            console.log('🖼️ Poster path:', firstMovie.poster_path);
            console.log('📝 Description:', firstMovie.overview.substring(0, 100) + '...');
        }
        
        console.log('');
        
        // Test 2: Séries populaires
        console.log('📺 Test 2: Séries populaires');
        const popularTV = await makeRequest('/tv/popular', { page: 1 });
        console.log('✅ Séries populaires:', popularTV.results.length, 'séries');
        
        if (popularTV.results.length > 0) {
            const firstTV = popularTV.results[0];
            console.log('🎭 Première série:', firstTV.name);
            console.log('🖼️ Poster path:', firstTV.poster_path);
            console.log('📝 Description:', firstTV.overview.substring(0, 100) + '...');
        }
        
        console.log('');
        
        // Test 3: Films tendance
        console.log('🔥 Test 3: Films tendance');
        const trendingMovies = await makeRequest('/trending/movie/week');
        console.log('✅ Films tendance:', trendingMovies.results.length, 'films');
        
        console.log('');
        
        // Test 4: Construction d'URL d'image
        console.log('🖼️ Test 4: Construction d\'URL d\'image');
        if (popularMovies.results.length > 0) {
            const movie = popularMovies.results[0];
            const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
            console.log('✅ URL d\'image:', imageUrl);
        }
        
        console.log('\n🎉 Tous les tests sont passés avec succès !');
        
    } catch (error) {
        console.error('❌ Erreur lors du test:', error.message);
        process.exit(1);
    }
}

// Lancer le test
testTMDBAPI();
