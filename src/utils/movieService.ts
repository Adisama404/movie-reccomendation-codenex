import Papa from 'papaparse';
import { Movie } from '../types/movie';

export class MovieService {
  private movies: Movie[] = [];
  private isLoaded = false;

  async loadMovies(): Promise<Movie[]> {
    if (this.isLoaded) {
      return this.movies;
    }

    try {
      const response = await fetch('/tmdb_5000_movies.csv');
      const csvText = await response.text();
      
      const result = Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        transform: (value, field) => {
          // Convert numeric fields
          if (['id', 'budget', 'revenue', 'runtime', 'vote_count'].includes(field)) {
            return parseInt(value) || 0;
          }
          if (field === 'vote_average') {
            return parseFloat(value) || 0;
          }
          return value;
        }
      });

      this.movies = result.data as Movie[];
      this.isLoaded = true;
      return this.movies;
    } catch (error) {
      console.error('Error loading movies:', error);
      return [];
    }
  }

  getMoviesByGenre(genre: string): Movie[] {
    return this.movies.filter(movie => 
      movie.genres.toLowerCase().includes(genre.toLowerCase())
    );
  }

  searchMovies(query: string): Movie[] {
    const searchTerm = query.toLowerCase();
    return this.movies.filter(movie =>
      (movie.title ?? '').toLowerCase().includes(searchTerm) ||
      (movie.overview ?? '').toLowerCase().includes(searchTerm) ||
      (movie.genres ?? '').toLowerCase().includes(searchTerm) ||
      (movie.cast ?? '').toLowerCase().includes(searchTerm) ||
      (movie.director ?? '').toLowerCase().includes(searchTerm)
    );
  }

  getTopRatedMovies(limit: number = 20): Movie[] {
    return this.movies
      .filter(movie => movie.vote_count > 100)
      .sort((a, b) => b.vote_average - a.vote_average)
      .slice(0, limit);
  }

  getRecommendations(movieId: number, limit: number = 6): Movie[] {
    const targetMovie = this.movies.find(m => m.id === movieId);
    if (!targetMovie) return [];

    const targetGenres = targetMovie.genres.toLowerCase().split(',').map(g => g.trim());
    
    return this.movies
      .filter(movie => movie.id !== movieId)
      .map(movie => {
        const movieGenres = movie.genres.toLowerCase().split(',').map(g => g.trim());
        const genreMatch = targetGenres.filter(genre => 
          movieGenres.some(mg => mg.includes(genre))
        ).length;
        
        const ratingScore = movie.vote_average / 10;
        const popularityScore = Math.min(movie.vote_count / 1000, 1);
        
        return {
          ...movie,
          score: genreMatch * 2 + ratingScore + popularityScore
        };
      })
      .sort((a, b) => (b as any).score - (a as any).score)
      .slice(0, limit);
  }

  getRandomMovies(limit: number = 10): Movie[] {
    const shuffled = [...this.movies].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, limit);
  }
}

export const movieService = new MovieService();