const BASE_URL = 'https://movie-catalog-clavaton.onrender.com'

const getHeaders = (withAuth = false) => {
  const headers = { 'Content-Type': 'application/json' }
  if (withAuth) {
    const token = localStorage.getItem('token')
    if (token) headers['Authorization'] = `Bearer ${token}`
  }
  return headers
}

// AUTH
export const registerUser = (email, password) =>
  fetch(`${BASE_URL}/users/register`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json())

export const loginUser = (email, password) =>
  fetch(`${BASE_URL}/users/login`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json())

// MOVIES
export const getMovies = () =>
  fetch(`${BASE_URL}/movies/getMovies`, {
    headers: getHeaders(),
  }).then((r) => r.json())

export const getMovie = (id) =>
  fetch(`${BASE_URL}/movies/getMovie/${id}`, {
    headers: getHeaders(),
  }).then((r) => r.json())

export const addMovie = (data) =>
  fetch(`${BASE_URL}/movies/addMovie`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(data),
  }).then((r) => r.json())

export const updateMovie = (id, data) =>
  fetch(`${BASE_URL}/movies/updateMovie/${id}`, {
    method: 'PATCH',
    headers: getHeaders(true),
    body: JSON.stringify(data),
  }).then((r) => r.json())

export const deleteMovie = (id) =>
  fetch(`${BASE_URL}/movies/deleteMovie/${id}`, {
    method: 'DELETE',
    headers: getHeaders(true),
  }).then((r) => r.json())

export const addComment = (id, comment) =>
  fetch(`${BASE_URL}/movies/addComment/${id}`, {
    method: 'PATCH',
    headers: getHeaders(true),
    body: JSON.stringify({ comment }),
  }).then((r) => r.json())

export const getComments = (id) =>
  fetch(`${BASE_URL}/movies/getComment/${id}`, {
    headers: getHeaders(true),
  }).then((r) => r.json())