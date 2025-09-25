/* ========================================
   STREAMFLIX - DONNÉES DES FILMS ET SÉRIES
   ======================================== */

const netflixContent = {
  trending: [
    {
      id: 1,
      title: "Stranger Things",
      type: "série",
      year: 2022,
      rating: 8.7,
      duration: "4 saisons",
      genre: ["Science-fiction", "Horreur", "Drame"],
      description: "Quand un garçon disparaît, ses amis, sa famille et la police locale se lancent dans une recherche effrénée. Pendant leur enquête, ils découvrent un mystère secret impliquant des expériences gouvernementales, des forces surnaturelles terrifiantes et une étrange petite fille.",
      longDescription: "Dans les années 1980, à Hawkins, en Indiana, un groupe d'adolescents découvre des phénomènes surnaturels et des expériences gouvernementales secrètes. La série mélange science-fiction, horreur et nostalgie des années 80, avec des références à la culture pop de l'époque.",
      cast: ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour", "Winona Ryder"],
      director: "Les frères Duffer",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Anglais", "Espagnol"]
    },
    {
      id: 2,
      title: "The Crown",
      type: "série",
      year: 2022,
      rating: 8.6,
      duration: "6 saisons",
      genre: ["Drame", "Biographie", "Histoire"],
      description: "Cette série dramatique suit la vie de la reine Elizabeth II et les événements qui ont façonné la seconde moitié du XXe siècle.",
      longDescription: "The Crown retrace le règne de la reine Elizabeth II, de son couronnement en 1952 jusqu'au début du XXIe siècle. La série explore les relations personnelles et politiques de la famille royale britannique.",
      cast: ["Claire Foy", "Olivia Colman", "Imelda Staunton", "Matt Smith"],
      director: "Peter Morgan",
      image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      isNetflixOriginal: true,
      maturityRating: "12+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 3,
      title: "Bridgerton",
      type: "série",
      year: 2022,
      rating: 8.2,
      duration: "2 saisons",
      genre: ["Drame", "Romance", "Période"],
      description: "Dans la haute société londonienne du XIXe siècle, la famille Bridgerton navigue dans les eaux troubles de l'amour, du mariage et des scandales.",
      longDescription: "Bridgerton suit les aventures romantiques et les intrigues de la famille Bridgerton dans la société londonienne de la Régence. Chaque saison se concentre sur un membre différent de la famille.",
      cast: ["Phoebe Dynevor", "Regé-Jean Page", "Nicola Coughlan", "Jonathan Bailey"],
      director: "Chris Van Dusen",
      image: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 4,
      title: "Ozark",
      type: "série",
      year: 2022,
      rating: 8.1,
      duration: "4 saisons",
      genre: ["Crime", "Drame", "Thriller"],
      description: "Un conseiller financier déménage sa famille des montagnes du Missouri pour laver de l'argent pour un cartel de drogue mexicain.",
      longDescription: "Ozark suit Marty Byrde, un conseiller financier qui doit déménager sa famille à Ozark, Missouri, après avoir été forcé de travailler pour un cartel de drogue mexicain. La série explore les conséquences de ses choix criminels.",
      cast: ["Jason Bateman", "Laura Linney", "Julia Garner", "Sofia Hublitz"],
      director: "Bill Dubuque",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 5,
      title: "The Witcher",
      type: "série",
      year: 2021,
      rating: 8.2,
      duration: "2 saisons",
      genre: ["Fantasy", "Aventure", "Action"],
      description: "Geralt de Riv, un chasseur de monstres mutant, lutte pour trouver sa place dans un monde où les gens sont souvent plus méchants que les bêtes.",
      longDescription: "Basée sur la série de livres d'Andrzej Sapkowski, The Witcher suit Geralt de Riv, un sorceleur qui chasse des monstres pour de l'argent. La série explore un monde de fantasy sombre et complexe.",
      cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan", "Joey Batey"],
      director: "Lauren Schmidt Hissrich",
      image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Anglais", "Polonais"]
    },
    {
      id: 6,
      title: "Money Heist",
      type: "série",
      year: 2021,
      rating: 8.3,
      duration: "5 parties",
      genre: ["Crime", "Drame", "Thriller"],
      description: "Un génie du crime surnommé 'Le Professeur' planifie le plus grand braquage de l'histoire pour réaliser un plan de 27 milliards d'euros.",
      longDescription: "La Casa de Papel suit un groupe de braqueurs qui tentent de voler la Monnaie royale espagnole. Le plan est orchestré par 'Le Professeur', un génie du crime qui a tout prévu.",
      cast: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño", "Pedro Alonso"],
      director: "Álex Pina",
      image: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      isNetflixOriginal: false,
      maturityRating: "16+",
      languages: ["Français", "Espagnol", "Anglais"]
    }
  ],
  movies: [
    {
      id: 7,
      title: "Red Notice",
      type: "film",
      year: 2021,
      rating: 6.3,
      duration: "1h 58min",
      genre: ["Action", "Comédie", "Crime"],
      description: "Un agent du FBI et deux voleurs d'art rivaux s'associent pour capturer le criminel le plus recherché au monde.",
      longDescription: "Red Notice est un film d'action comique qui suit un agent du FBI, un voleur d'art et un faussaire dans une course autour du monde pour récupérer des œufs de Fabergé volés.",
      cast: ["Dwayne Johnson", "Ryan Reynolds", "Gal Gadot", "Ritu Arya"],
      director: "Rawson Marshall Thurber",
      image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      isNetflixOriginal: true,
      maturityRating: "12+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 8,
      title: "Don't Look Up",
      type: "film",
      year: 2021,
      rating: 7.2,
      duration: "2h 18min",
      genre: ["Comédie", "Drame", "Science-fiction"],
      description: "Deux astronomes tentent d'avertir l'humanité qu'un astéroïde va détruire la planète Terre.",
      longDescription: "Don't Look Up est une satire sombre qui suit deux astronomes qui tentent de convaincre le monde qu'un astéroïde va détruire la Terre, mais personne ne les prend au sérieux.",
      cast: ["Leonardo DiCaprio", "Jennifer Lawrence", "Meryl Streep", "Jonah Hill"],
      director: "Adam McKay",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      isNetflixOriginal: true,
      maturityRating: "12+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 9,
      title: "The Irishman",
      type: "film",
      year: 2019,
      rating: 7.8,
      duration: "3h 29min",
      genre: ["Crime", "Drame", "Biographie"],
      description: "Un livreur de viande devient un tueur à gages et se lie d'amitié avec Jimmy Hoffa, le président du syndicat des Teamsters.",
      longDescription: "The Irishman raconte l'histoire de Frank Sheeran, un livreur de viande devenu tueur à gages, et sa relation avec le président du syndicat des Teamsters, Jimmy Hoffa.",
      cast: ["Robert De Niro", "Al Pacino", "Joe Pesci", "Harvey Keitel"],
      director: "Martin Scorsese",
      image: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 10,
      title: "Extraction",
      type: "film",
      year: 2020,
      rating: 6.7,
      duration: "1h 56min",
      genre: ["Action", "Thriller", "Crime"],
      description: "Un mercenaire doit sauver le fils d'un baron de la drogue international kidnappé.",
      longDescription: "Extraction suit Tyler Rake, un mercenaire qui accepte une mission de sauvetage dangereuse : sauver le fils kidnappé d'un baron de la drogue international.",
      cast: ["Chris Hemsworth", "Rudhraksh Jaiswal", "Randeep Hooda", "Golshifteh Farahani"],
      director: "Sam Hargrave",
      image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Anglais", "Hindi"]
    },
    {
      id: 11,
      title: "Bird Box",
      type: "film",
      year: 2018,
      rating: 6.6,
      duration: "2h 4min",
      genre: ["Horreur", "Thriller", "Science-fiction"],
      description: "Cinq ans après qu'une présence invisible ait poussé la plupart de la société au suicide, une survivante et ses deux enfants cherchent un refuge.",
      longDescription: "Bird Box suit Malorie, une mère qui doit protéger ses enfants d'une entité invisible qui pousse les gens au suicide. Elle doit voyager en aveugle pour atteindre un refuge sûr.",
      cast: ["Sandra Bullock", "Trevante Rhodes", "John Malkovich", "Sarah Paulson"],
      director: "Susanne Bier",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 12,
      title: "The Platform",
      type: "film",
      year: 2019,
      rating: 7.0,
      duration: "1h 34min",
      genre: ["Horreur", "Science-fiction", "Thriller"],
      description: "Un homme se réveille dans une prison verticale où la nourriture descend d'un niveau à l'autre. Les détenus des niveaux supérieurs mangent plus que nécessaire.",
      longDescription: "The Platform est un thriller dystopique qui explore les inégalités sociales à travers une prison verticale où la nourriture est distribuée de haut en bas.",
      cast: ["Ivan Massagué", "Zorion Eguileor", "Antonia San Juan", "Emilio Buale"],
      director: "Galder Gaztelu-Urrutia",
      image: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      isNetflixOriginal: false,
      maturityRating: "16+",
      languages: ["Français", "Espagnol", "Anglais"]
    }
  ],
  series: [
    {
      id: 13,
      title: "Squid Game",
      type: "série",
      year: 2021,
      rating: 8.1,
      duration: "1 saison",
      genre: ["Drame", "Thriller", "Mystère"],
      description: "Des centaines de joueurs endettés acceptent de participer à des jeux d'enfants mortels pour gagner un prix de 45,6 milliards de won.",
      longDescription: "Squid Game suit des centaines de joueurs endettés qui participent à des jeux d'enfants mortels pour gagner un prix de 45,6 milliards de won. La série explore les thèmes de l'inégalité sociale et de la survie.",
      cast: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-joon", "Jung Ho-yeon"],
      director: "Hwang Dong-hyuk",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Coréen", "Anglais"]
    },
    {
      id: 14,
      title: "Dark",
      type: "série",
      year: 2020,
      rating: 8.7,
      duration: "3 saisons",
      genre: ["Science-fiction", "Thriller", "Mystère"],
      description: "Une famille de quatre générations explore une conspiration de voyage dans le temps qui s'étend sur plusieurs décennies.",
      longDescription: "Dark est une série complexe de science-fiction qui explore les thèmes du temps, de la causalité et de la destinée à travers l'histoire de quatre familles dans une petite ville allemande.",
      cast: ["Louis Hofmann", "Lisa Vicari", "Maja Schöne", "Oliver Masucci"],
      director: "Baran bo Odar",
      image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Allemand", "Anglais"]
    },
    {
      id: 15,
      title: "The Queen's Gambit",
      type: "série",
      year: 2020,
      rating: 8.5,
      duration: "1 saison",
      genre: ["Drame", "Biographie"],
      description: "Dans les années 1950 et 1960, une jeune orpheline prodige des échecs lutte contre l'addiction tout en tentant de devenir la meilleure joueuse du monde.",
      longDescription: "The Queen's Gambit suit Beth Harmon, une jeune orpheline qui découvre un talent extraordinaire pour les échecs et tente de devenir la meilleure joueuse du monde tout en luttant contre l'addiction.",
      cast: ["Anya Taylor-Joy", "Bill Camp", "Marielle Heller", "Thomas Brodie-Sangster"],
      director: "Scott Frank",
      image: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      isNetflixOriginal: true,
      maturityRating: "12+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 16,
      title: "Lupin",
      type: "série",
      year: 2021,
      rating: 7.5,
      duration: "2 parties",
      genre: ["Crime", "Drame", "Mystère"],
      description: "Inspiré par les aventures d'Arsène Lupin, Assane Diop décide de venger son père pour une injustice commise par une riche famille.",
      longDescription: "Lupin suit Assane Diop, un gentleman cambrioleur moderne qui utilise les techniques d'Arsène Lupin pour venger son père et révéler la vérité sur un crime commis il y a des années.",
      cast: ["Omar Sy", "Ludivine Sagnier", "Clotilde Hesme", "Nicole Garcia"],
      director: "Louis Leterrier",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      isNetflixOriginal: true,
      maturityRating: "12+",
      languages: ["Français", "Anglais"]
    },
    {
      id: 17,
      title: "Narcos",
      type: "série",
      year: 2017,
      rating: 8.8,
      duration: "3 saisons",
      genre: ["Crime", "Drame", "Biographie"],
      description: "Une chronique de la guerre contre la drogue colombienne, racontée à travers les yeux d'un agent de la DEA et de Pablo Escobar.",
      longDescription: "Narcos retrace l'ascension et la chute du baron de la drogue Pablo Escobar et des cartels colombiens, ainsi que les efforts de la DEA pour les arrêter.",
      cast: ["Wagner Moura", "Pedro Pascal", "Boyd Holbrook", "Joanna Christie"],
      director: "Chris Brancato",
      image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Espagnol", "Anglais"]
    },
    {
      id: 18,
      title: "House of Cards",
      type: "série",
      year: 2018,
      rating: 8.7,
      duration: "6 saisons",
      genre: ["Drame", "Thriller", "Politique"],
      description: "Un politicien impitoyable et sans scrupules et sa femme tout aussi manipulatrice manœuvrent pour obtenir le pouvoir à Washington.",
      longDescription: "House of Cards suit Frank Underwood, un politicien démocrate de Caroline du Sud, et sa femme Claire, dans leur quête impitoyable du pouvoir à Washington.",
      cast: ["Kevin Spacey", "Robin Wright", "Kate Mara", "Corey Stoll"],
      director: "Beau Willimon",
      image: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=400&h=600&fit=crop",
      heroImage: "https://images.unsplash.com/photo-1489599807-0a0b4a3b0a0a?w=1920&h=1080&fit=crop",
      trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      isNetflixOriginal: true,
      maturityRating: "16+",
      languages: ["Français", "Anglais"]
    }
  ]
};

// Fonction pour obtenir un contenu par ID
function getContentById(id) {
  // Chercher d'abord dans les données locales
  const allContent = [...netflixContent.trending, ...netflixContent.movies, ...netflixContent.series];
  let found = allContent.find(item => item.id === parseInt(id));
  
  if (found) {
    return found;
  }
  
  // Si pas trouvé, chercher dans les données TMDB chargées
  if (window.tmdbService && window.tmdbService.currentResults) {
    const tmdbContent = [...(window.tmdbService.currentResults.movies || []), ...(window.tmdbService.currentResults.tvShows || [])];
    found = tmdbContent.find(item => item.id === parseInt(id));
    if (found) {
      return found;
    }
  }
  
  // Chercher dans toutes les sections chargées
  const sections = document.querySelectorAll('.movie-row');
  for (const section of sections) {
    const cards = section.querySelectorAll('.movie-card');
    for (const card of cards) {
      if (card.dataset.movieId && parseInt(card.dataset.movieId) === parseInt(id)) {
        // Récupérer les données du film depuis la carte
        const title = card.querySelector('.movie-card__title')?.textContent || 'Titre inconnu';
        const year = card.querySelector('.movie-card__year')?.textContent || 'N/A';
        const rating = card.querySelector('.movie-card__rating')?.textContent || 'N/A';
        const image = card.querySelector('.movie-card__image img')?.src || '';
        const category = card.dataset.category || 'movies';
        
        return {
          id: parseInt(id),
          title: title,
          description: 'Description non disponible',
          image: image,
          year: year,
          rating: rating,
          genre: ['Non disponible'],
          duration: 'N/A',
          category: category
        };
      }
    }
  }
  
  return null;
}

// Fonction pour obtenir du contenu par catégorie
function getContentByCategory(category) {
  return netflixContent[category] || [];
}

// Export pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { netflixContent, getContentById, getContentByCategory };
} else {
  // Browser - rendre les fonctions disponibles globalement
  window.getContentById = getContentById;
  window.getContentByCategory = getContentByCategory;
  window.netflixContent = netflixContent;
}
