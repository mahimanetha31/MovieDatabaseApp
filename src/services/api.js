// src/services/api.js
const API_KEY = '0766ea13798a8451d8c1648eec5e6c16' // Replace with your actual TMDB API key
const BASE_URL = 'https://api.themoviedb.org/3'

export const fetchPopularMovies = async (page = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return response.json()
}

export const fetchTopRatedMovies = async (page = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return response.json()
}

export const fetchUpcomingMovies = async (page = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return response.json()
}

export const fetchMovieDetails = async id => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
  )
  return response.json()
}

export const fetchMovieCredits = async id => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
  )
  return response.json()
}

export const fetchSearchResults = async (query, page = 1) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${page}`,
  )
  return response.json()
}

// Helper function to build image URLs
export const getImageUrl = (path, size = 'w500') =>
  path
    ? `https://image.tmdb.org/t/p/${size}${path}`
    : 'https://placehold.co/500x750?text=No+Poster'
