import React from 'react';
import { Star, Calendar, Clock } from 'lucide-react';
import { Movie } from '../types/movie';
import { getMoviePoster, formatGenres, formatRuntime } from '../utils/tmdbApi';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const genres = formatGenres(movie.genres);
  const posterUrl = getMoviePoster(movie.title);

  return (
    <div 
      className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:scale-105"
      onClick={() => onClick(movie)}
    >
      <div className="relative">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full h-64 object-cover group-hover:opacity-90 transition-opacity"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1489599511986-c2b8e5b1b5b5?w=500&h=750&fit=crop';
          }}
        />
        <div className="absolute top-2 right-2 bg-purple-600 text-white px-2 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
          <Star className="w-3 h-3 fill-current" />
          {movie.vote_average.toFixed(1)}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
          {movie.title}
        </h3>
        
        <div className="flex items-center gap-4 text-gray-400 text-sm mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(movie.release_date).getFullYear()}
          </div>
          {movie.runtime > 0 && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatRuntime(movie.runtime)}
            </div>
          )}
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {genres.slice(0, 2).map((genre, index) => (
            <span
              key={index}
              className="bg-purple-900/50 text-purple-300 px-2 py-1 rounded-full text-xs"
            >
              {genre}
            </span>
          ))}
        </div>
        
        <p className="text-gray-300 text-sm line-clamp-3">
          {movie.overview}
        </p>
      </div>
    </div>
  );
};