const API_KEY = process.env.REACT_APP_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';


const fetchFromAPI = async (params) => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.Response === 'False') {
      throw new Error(data.Error || 'Unknown error occurred');
    }
    
    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};


export const searchMovies = async (query, type = '', page = 1) => {
  const typeParam = type ? `&type=${type}` : '';
  return fetchFromAPI(`s=${encodeURIComponent(query)}${typeParam}&page=${page}`);
};


export const getMovieDetails = async (id) => {
  return fetchFromAPI(`i=${id}&plot=full`);
};