import React from 'react';
import { useFavorites } from '../context/FavoritesContext';

const MovieDetails = ({ movie }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(movie.imdbID);

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Type: movie.Type,
        Poster: movie.Poster
      });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <img 
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'} 
            alt={movie.Title}
            className="h-96 w-full object-cover md:w-80"
          />
        </div>
        <div className="p-8">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold text-gray-900">{movie.Title}</h1>
            <button
              onClick={handleFavoriteClick}
              className="text-red-500 hover:text-red-700 focus:outline-none"
              aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {favorite ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                  <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              )}
            </button>
          </div>
          
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600"><span className="font-semibold">Year:</span> {movie.Year}</p>
              <p className="text-gray-600"><span className="font-semibold">Rated:</span> {movie.Rated}</p>
              <p className="text-gray-600"><span className="font-semibold">Released:</span> {movie.Released}</p>
              <p className="text-gray-600"><span className="font-semibold">Runtime:</span> {movie.Runtime}</p>
              <p className="text-gray-600"><span className="font-semibold">Genre:</span> {movie.Genre}</p>
            </div>
            
            <div>
              <p className="text-gray-600"><span className="font-semibold">Director:</span> {movie.Director}</p>
              <p className="text-gray-600"><span className="font-semibold">Writer:</span> {movie.Writer}</p>
              <p className="text-gray-600"><span className="font-semibold">Actors:</span> {movie.Actors}</p>
              <p className="text-gray-600"><span className="font-semibold">Language:</span> {movie.Language}</p>
              <p className="text-gray-600"><span className="font-semibold">Country:</span> {movie.Country}</p>
            </div>
          </div>
          
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Plot</h2>
            <p className="text-gray-700">{movie.Plot}</p>
          </div>
          
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Ratings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {movie.Ratings && movie.Ratings.map((rating, index) => (
                <div key={index} className="bg-gray-100 p-3 rounded-lg">
                  <p className="font-semibold">{rating.Source}</p>
                  <p>{rating.Value}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-6">
            <p className="text-gray-600"><span className="font-semibold">IMDb Rating:</span> {movie.imdbRating}</p>
            <p className="text-gray-600"><span className="font-semibold">IMDb Votes:</span> {movie.imdbVotes}</p>
            <p className="text-gray-600"><span className="font-semibold">Box Office:</span> {movie.BoxOffice || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;