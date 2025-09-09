import React from 'react';
import { X, Star, Calendar, Clock, DollarSign, Users } from 'lucide-react';
import { Movie } from '../types/movie';
import { getMoviePoster, formatGenres, formatRuntime, formatCurrency } from '../utils/tmdbApi';

interface MovieModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  recommendations: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

export const MovieModal: React.FC<MovieModalProps> = ({ 
  movie, 
  isOpen, 
  onClose, 
  recommendations,
  onMovieSelect 
}) => {
  if (!isOpen || !movie) return null;

  const genres = formatGenres(movie.genres);
  const posterUrl = getMoviePoster(movie.title);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3">
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-full h-96 md:h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1489599511986-c2b8e5b1b5b5?w=500&h=750&fit=crop';
                }}
              />
            </div>
            
            <div className="md:w-2/3 p-6">
              <h1 className="text-3xl font-bold text-white mb-2">{movie.title}</h1>
              
              {movie.tagline && (
                <p className="text-purple-300 italic mb-4">{movie.tagline}</p>
              )}
              
              <div className="flex flex-wrap gap-4 mb-4 text-gray-300">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{movie.vote_average.toFixed(1)}</span>
                  <span className="text-gray-400">({movie.vote_count.toLocaleString()} votes)</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {new Date(movie.release_date).getFullYear()}
                </div>
                
                {movie.runtime > 0 && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    {formatRuntime(movie.runtime)}
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {genres.map((genre, index) => (
                  <span
                    key={index}
                    className="bg-purple-900/50 text-purple-300 px-3 py-1 rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">{movie.overview}</p>
              
              {(movie.budget > 0 || movie.revenue > 0) && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {movie.budget > 0 && (
                    <div className="bg-gray-800 p-3 rounded-lg">
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <DollarSign className="w-4 h-4" />
                        Budget
                      </div>
                      <div className="text-white font-semibold">
                        {formatCurrency(movie.budget)}
                      </div>
                    </div>
                  )}
                  
                  {movie.revenue > 0 && (
                    <div className="bg-gray-800 p-3 rounded-lg">
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <DollarSign className="w-4 h-4" />
                        Revenue
                      </div>
                      <div className="text-white font-semibold">
                        {formatCurrency(movie.revenue)}
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {movie.director && (
                <div className="mb-4">
                  <h3 className="text-purple-300 font-semibold mb-2">Director</h3>
                  <p className="text-gray-300">{movie.director}</p>
                </div>
              )}
            </div>
          </div>
          
          {recommendations.length > 0 && (
            <div className="p-6 border-t border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">You might also like</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="cursor-pointer group"
                    onClick={() => onMovieSelect(rec)}
                  >
                    <img
                      src={getMoviePoster(rec.title)}
                      alt={rec.title}
                      className="w-full h-32 object-cover rounded-lg group-hover:opacity-80 transition-opacity"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1489599511986-c2b8e5b1b5b5?w=500&h=750&fit=crop';
                      }}
                    />
                    <p className="text-white text-sm mt-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                      {rec.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};