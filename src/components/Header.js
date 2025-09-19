import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-xl border-b border-gray-700">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
        <Link to="/" className="text-3xl font-bold mb-4 sm:mb-0 hover:text-blue-400 transition-colors">
          🎬 CineSearch
        </Link>
        <nav>
          <ul className="flex space-x-4 sm:space-x-6">
            <li>
              <Link 
                to="/" 
                className={`px-4 py-2 rounded-lg transition-all duration-200 hover:bg-gray-700 ${
                  location.pathname === '/' 
                    ? 'bg-blue-600 font-semibold shadow-lg' 
                    : 'text-gray-300'
                }`}
              >
                🔍 Search
              </Link>
            </li>
            <li>
              <Link 
                to="/favorites" 
                className={`px-4 py-2 rounded-lg transition-all duration-200 hover:bg-gray-700 ${
                  location.pathname === '/favorites' 
                    ? 'bg-blue-600 font-semibold shadow-lg' 
                    : 'text-gray-300'
                }`}
              >
                ❤️ Favorites
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;