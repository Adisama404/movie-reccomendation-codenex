import React, { useState, useEffect } from 'react';
import { Film, Sparkles, TrendingUp } from 'lucide-react';
import { Movie } from './types/movie';
import { movieService } from './utils/movieService';
import { MovieCard } from './components/MovieCard';
import { MovieModal } from './components/MovieModal';
import { SearchBar } from './components/SearchBar';
import { LoadingSpinner } from './components/LoadingSpinner';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [displayedMovies, setDisplayedMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [currentView, setCurrentView] = useState<'featured' | 'top-rated' | 'search'>('featured');
  const [searchedMovie, setSearchedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    setIsLoading(true);
    try {
      const loadedMovies = await movieService.loadMovies();
      setMovies(loadedMovies);
      setDisplayedMovies(movieService.getRandomMovies(20));
    } catch (error) {
      console.error('Failed to load movies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    const recs = movieService.getRecommendations(movie.id);
    setRecommendations(recs);
    setIsModalOpen(true);
  };

  const handleSearch = (query: string) => {
    const results = movieService.searchMovies(query);
    
    if (results.length > 0) {
      // Find the best match (exact title match or first result)
      const exactMatch = results.find(movie => 
        movie.title.toLowerCase() === query.toLowerCase()
      );
      const primaryMovie = exactMatch || results[0];
      
      setSearchedMovie(primaryMovie);
      
      // Get recommendations for the primary movie
      const recommendations = movieService.getRecommendations(primaryMovie.id, 15);
      
      // Show the searched movie first, then recommendations
      const displayMovies = [primaryMovie, ...recommendations.filter(rec => rec.id !== primaryMovie.id)];
      setDisplayedMovies(displayMovies);
      setCurrentView('search');
    } else {
      setSearchedMovie(null);
      setDisplayedMovies([]);
      setCurrentView('search');
    }
  };

  const handleGenreFilter = (genre: string) => {
    setSelectedGenre(genre);
    if (genre === 'All') {
      setDisplayedMovies(movieService.getRandomMovies(20));
      setCurrentView('featured');
    } else {
      const filtered = movieService.getMoviesByGenre(genre);
      setDisplayedMovies(filtered);
      setCurrentView('search');
    }
  };

  const showTopRated = () => {
    const topMovies = movieService.getTopRatedMovies(20);
    setDisplayedMovies(topMovies);
    setCurrentView('top-rated');
    setSelectedGenre('All');
    setSearchedMovie(null);
  };

  const showFeatured = () => {
    setDisplayedMovies(movieService.getRandomMovies(20));
    setCurrentView('featured');
    setSelectedGenre('All');
    setSearchedMovie(null);
    setSearchedMovie(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-black">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-black">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-purple-900/30">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Film className="w-8 h-8 text-purple-500" />
              <h1 className="text-2xl font-bold text-white">CineRecommend</h1>
            </div>
            
            <nav className="flex items-center gap-4">
              <button
                onClick={showFeatured}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'featured'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Featured
              </button>
              
              <button
                onClick={showTopRated}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'top-rated'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                Top Rated
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filters */}
        <SearchBar
          onSearch={handleSearch}
          onGenreFilter={handleGenreFilter}
          selectedGenre={selectedGenre}
        />

        {/* Results Header */}
        <div className="mb-6">
          {currentView === 'search' && searchedMovie ? (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Search Results for "{searchedMovie.title}"
              </h2>
              <p className="text-gray-400">
                Found your movie! Here are similar recommendations based on genre and ratings.
              </p>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {currentView === 'featured' && 'Featured Movies'}
                {currentView === 'top-rated' && 'Top Rated Movies'}
                {currentView === 'search' && displayedMovies.length === 0 ? 'No Results Found' : `${displayedMovies.length} Results`}
              </h2>
              <p className="text-gray-400">
                {currentView === 'featured' && 'Discover amazing movies handpicked for you'}
                {currentView === 'top-rated' && 'The highest rated movies of all time'}
                {currentView === 'search' && displayedMovies.length === 0 ? 'Try adjusting your search terms' : 'Movies matching your search criteria'}
              </p>
            </div>
          )}
        </div>

        {/* Searched Movie Highlight */}
        {currentView === 'search' && searchedMovie && (
          <div className="mb-8">
            <div className="bg-gradient-to-r from-purple-900/50 to-purple-800/30 rounded-2xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-semibold text-purple-300 mb-4 flex items-center gap-2">
                <Search className="w-5 h-5" />
                Your Search Result
              </h3>
              <div className="max-w-sm">
                <MovieCard
                  movie={searchedMovie}
                  onClick={handleMovieClick}
                />
              </div>
            </div>
          </div>
        )}

        {/* Similar Movies Section */}
        {currentView === 'search' && searchedMovie && displayedMovies.length > 1 && (
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-2">Movies Similar to "{searchedMovie.title}"</h3>
            <p className="text-gray-400 mb-4">Based on genre, ratings, and popularity</p>
          </div>
        )}

        {/* Movie Grid */}
        {displayedMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {(currentView === 'search' && searchedMovie ? 
              displayedMovies.filter(movie => movie.id !== searchedMovie.id) : 
              displayedMovies
            ).map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onClick={handleMovieClick}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Film className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No movies found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </main>

      {/* Movie Modal */}
      <MovieModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        recommendations={recommendations}
        onMovieSelect={handleMovieClick}
      />
    </div>
  );
}

export default App;