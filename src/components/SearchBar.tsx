import React, { useState } from 'react';
import { Search, Filter, ArrowRight } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onGenreFilter: (genre: string) => void;
  selectedGenre: string;
}

const POPULAR_GENRES = [
  'All',
  'Action',
  'Adventure',
  'Comedy',
  'Drama',
  'Horror',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Animation'
];

export const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  onGenreFilter, 
  selectedGenre 
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl mb-8">
      <form onSubmit={handleSearch} className="mb-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search movies, actors, directors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 text-white pl-12 pr-4 py-3 rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none transition-colors"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-lg transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
      
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="text-gray-400 w-5 h-5" />
        <span className="text-gray-400 text-sm">Filter by genre:</span>
        {POPULAR_GENRES.map((genre) => (
          <button
            key={genre}
            onClick={() => onGenreFilter(genre)}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              selectedGenre === genre
                ? 'bg-purple-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
};