// TMDB API utilities for fetching movie posters
const TMDB_API_KEY = 'your_api_key_here'; // In production, use environment variables
const TMDB_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const TMDB_SEARCH_URL = 'https://api.themoviedb.org/3/search/movie';

// Movie poster mappings for popular movies (fallback when API is not available)
const MOVIE_POSTERS: { [key: string]: string } = {
  'avatar': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=750&fit=crop',
  'titanic': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=750&fit=crop',
  'the dark knight': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'star wars': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=750&fit=crop',
  'avengers': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'jurassic park': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop',
  'the lion king': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'forrest gump': 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500&h=750&fit=crop',
  'the matrix': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=750&fit=crop',
  'pulp fiction': 'https://images.unsplash.com/photo-1489599511986-c2b8e5b1b5b5?w=500&h=750&fit=crop',
  'the godfather': 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500&h=750&fit=crop',
  'inception': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=750&fit=crop',
  'interstellar': 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=500&h=750&fit=crop',
  'the shawshank redemption': 'https://images.unsplash.com/photo-1489599511986-c2b8e5b1b5b5?w=500&h=750&fit=crop',
  'goodfellas': 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500&h=750&fit=crop',
  'casino royale': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'iron man': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'spider-man': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'batman': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'superman': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'wonder woman': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'black panther': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'guardians of the galaxy': 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=500&h=750&fit=crop',
  'thor': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'captain america': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'deadpool': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'x-men': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'fantastic four': 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
  'transformers': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=750&fit=crop',
  'fast and furious': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=750&fit=crop',
  'mission impossible': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'james bond': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'john wick': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'the terminator': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=750&fit=crop',
  'alien': 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=500&h=750&fit=crop',
  'predator': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'blade runner': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=750&fit=crop',
  'mad max': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=750&fit=crop',
  'die hard': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'lethal weapon': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'rocky': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=750&fit=crop',
  'rambo': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'indiana jones': 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
  'pirates of the caribbean': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=750&fit=crop',
  'lord of the rings': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop',
  'harry potter': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop',
  'the hobbit': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop',
  'chronicles of narnia': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop',
  'toy story': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'finding nemo': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'monsters inc': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'the incredibles': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'cars': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=750&fit=crop',
  'up': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'wall-e': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=750&fit=crop',
  'frozen': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'moana': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'coco': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'shrek': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'despicable me': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'minions': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'how to train your dragon': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop',
  'kung fu panda': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'madagascar': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'ice age': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'rio': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'the jungle book': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'beauty and the beast': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'the little mermaid': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'aladdin': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'mulan': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'pocahontas': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'the princess and the frog': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'tangled': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'brave': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'wreck-it ralph': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'big hero 6': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'zootopia': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'encanto': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'turning red': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'luca': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'soul': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'onward': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
  'raya and the last dragon': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop'
};

const DEFAULT_POSTER = 'https://images.unsplash.com/photo-1489599511986-c2b8e5b1b5b5?w=500&h=750&fit=crop';

export const getMoviePoster = (title: string): string => {
  const normalizedTitle = title.toLowerCase();
  
  // Check for exact matches first
  if (MOVIE_POSTERS[normalizedTitle]) {
    return MOVIE_POSTERS[normalizedTitle];
  }
  
  // Check for partial matches
  for (const [key, poster] of Object.entries(MOVIE_POSTERS)) {
    if (normalizedTitle.includes(key) || key.includes(normalizedTitle)) {
      return poster;
    }
  }
  
  // Generate a consistent poster based on title hash for consistency
  const hash = title.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  
  const posterOptions = [
    'https://images.unsplash.com/photo-1489599511986-c2b8e5b1b5b5?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=500&h=750&fit=crop',
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=750&fit=crop'
  ];
  
  return posterOptions[Math.abs(hash) % posterOptions.length];
};

export const formatGenres = (genres: string): string[] => {
  try {
    // Handle JSON format from CSV
    const parsed = JSON.parse(genres.replace(/'/g, '"'));
    return parsed.map((g: any) => g.name);
  } catch {
    // Handle simple comma-separated format
    return genres.split(',').map(g => g.trim()).filter(g => g);
  }
};

export const formatRuntime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};