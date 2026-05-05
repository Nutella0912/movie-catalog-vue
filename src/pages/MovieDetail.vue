<template>
  <div class="page">
    <div v-if="loading" class="loader-wrap"><div class="loader"></div></div>

    <div v-else-if="error" class="alert alert-error">{{ error }}</div>

    <template v-else-if="movie">
      <!-- Back -->
      <RouterLink to="/movies" class="back-link">← Back to Catalog</RouterLink>

      <!-- Movie Info -->
      <div class="movie-detail">
        <div class="movie-meta-top">
          <span class="tag">{{ movie.genre }}</span>
          <span class="movie-year-badge">{{ movie.year }}</span>
        </div>
        <h1 class="movie-detail-title">{{ movie.title }}</h1>
        <p class="movie-detail-director">Directed by {{ movie.director }}</p>
        <hr class="divider" />
        <p class="movie-detail-desc">{{ movie.description }}</p>

        <!-- Trailer -->
        <div v-if="trailerEmbedId" class="trailer-section">
          <h2 class="trailer-title">Trailer</h2>
          <div class="trailer-wrap">
            <iframe
              :src="`https://www.youtube.com/embed/${trailerEmbedId}`"
              title="Movie Trailer"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>

      <!-- Comment Section omitted for brevity -->
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getMovie, getComments, addComment } from '../utils/api'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const auth = useAuthStore()
const id = route.params.id

const movie = ref(null)
const loading = ref(true)
const error = ref('')
const comments = ref([])
const loadingComments = ref(false)
const newComment = ref('')
const submitting = ref(false)
const commentError = ref('')

/**
 * PLACE THE UPDATED COMPUTED PROPERTY HERE
 * This handles various YouTube URL formats (shorts, watch, mobile)
 */
const trailerEmbedId = computed(() => {
  const url = movie.value?.trailerUrl
  if (!url) return null
  
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/
  const match = url.match(regExp)
  
  // YouTube IDs are always 11 characters
  return (match && match[2].length === 11) ? match[2] : null
})

onMounted(async () => {
  try {
    movie.value = await getMovie(id)
    if (movie.value.message) {
      error.value = movie.value.message
      movie.value = null
      return
    }
  } catch {
    error.value = 'Failed to load movie.'
  } finally {
    loading.value = false
  }

  if (auth.isLoggedIn) {
    loadingComments.value = true
    try {
      const data = await getComments(id)
      comments.value = data.comments || []
    } catch {
      // silent fail
    } finally {
      loadingComments.value = false
    }
  }
})

// submitComment function omitted for brevity
</script>