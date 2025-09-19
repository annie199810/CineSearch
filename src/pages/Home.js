import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import { searchMovies } from '../services/omdbApi';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedType, setSelectedType] = useState('');

  const handleSearch = async (query, page = 1, type = selectedType) => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const data = await searchMovies(query, type, page);
      setMovies(data.Search || []);
      setTotalPages(Math.ceil(parseInt(data.totalResults) / 10));
      setSearchQuery(query);
      setCurrentPage(page);
    } catch (err) {
      setError(err.message);
      setMovies([]);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTypeChange = (type) => {
    setSelectedType(type);
    if (searchQuery) {
      handleSearch(searchQuery, 1, type);
    }
  };

  const handlePageChange = (page) => {
    handleSearch(searchQuery, page, selectedType);
    window.scrollTo(0, 0);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">🎬 CineSearch</h1>
        <p className="text-gray-400">Discover movies in stunning dark mode</p>
      </div>

      {/* Search Section */}
      <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700 p-6 mb-8">
        <SearchBar onSearch={(query) => handleSearch(query, 1, selectedType)} />
        <FilterDropdown selectedType={selectedType} onTypeChange={handleTypeChange} />
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-900 bg-opacity-50 border border-red-700 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="text-red-300">{error}</span>
          </div>
        </div>
      )}

      {/* Results */}
      <MovieGrid movies={movies} isLoading={isLoading} />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {/* Search Suggestions */}
      {!isLoading && movies.length === 0 && !error && (
        <div className="text-center mt-12">
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-4">🌟 Ready to explore?</h3>
            <p className="text-gray-400 mb-6">Try searching for popular titles:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Avengers', 'The Dark Knight', 'Inception', 'Interstellar', 'Pulp Fiction'].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSearch(suggestion)}
                  className="bg-gray-700 text-gray-300 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 border border-gray-600"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;