import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import MovieGrid from '../components/MovieGrid';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Favorite Movies</h1>
      
      {favorites.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">You haven't added any favorites yet.</p>
        </div>
      ) : (
        <MovieGrid movies={favorites} isLoading={false} />
      )}
    </div>
  );
};

export default Favorites;