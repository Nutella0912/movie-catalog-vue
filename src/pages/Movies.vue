<template>
  <div class="page">
    <div class="page-header">
      <h1 class="page-title">Movie Catalog</h1>
      <p class="page-subtitle">{{ movies.length }} films in the collection</p>
    </div>

    <div class="catalog-toolbar">
      <input
        v-model="search"
        class="form-input search-input"
        placeholder="Search by title, director, or genre…"
      />
    </div>

    <div v-if="loading" class="loader-wrap"><div class="loader"></div></div>

    <div v-else-if="error" class="alert alert-error">{{ error }}</div>

    <div v-else-if="filtered.length === 0" class="empty-state">
      <div class="empty-state-icon">◎</div>
      <h3>No Movies Found</h3>
      <p>Try a different search term.</p>
    </div>

    <div v-else class="movies-grid">
      <!-- Ensure MovieCard.vue uses movie.trailerUrl exactly -->
      <MovieCard v-for="movie in filtered" :key="movie._id" :movie="movie" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import MovieCard from '../components/MovieCard.vue'
import { getMovies } from '../utils/api'

const movies = ref([])
const loading = ref(true)
const error = ref('')
const search = ref('')

const filtered = computed(() => {
  const q = search.value.toLowerCase()
  if (!q) return movies.value
  return movies.value.filter(
    (m) =>
      m.title?.toLowerCase().includes(q) ||
      m.director?.toLowerCase().includes(q) ||
      m.genre?.toLowerCase().includes(q) ||
      m.year?.toString().includes(q) // Added year search for better UX
  )
})

onMounted(async () => {
  try {
    const data = await getMovies()
    // DEBUG: Check your browser console to see if trailerUrl exists here
    console.log("Movies received from API:", data.movies) 
    movies.value = data.movies || []
  } catch (err) {
    console.error("Fetch error:", err)
    error.value = 'Failed to load movies. Please try again.'
  } finally {
    loading.value = false
  }
})
</script>