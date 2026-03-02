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

      <!-- Comment Section -->
      <section class="comments-section">
        <h2 class="comments-title">Comments</h2>

        <!-- Add Comment -->
        <div v-if="auth.isLoggedIn" class="add-comment">
          <textarea
            v-model="newComment"
            class="form-textarea"
            placeholder="Share your thoughts on this film…"
            rows="3"
          ></textarea>
          <div v-if="commentError" class="alert alert-error">{{ commentError }}</div>
          <button class="btn btn-primary btn-sm" :disabled="submitting" @click="submitComment">
            {{ submitting ? 'Posting...' : 'Post Comment' }}
          </button>
        </div>
        <div v-else class="login-prompt">
          <RouterLink to="/login" class="auth-link">Sign in</RouterLink> to leave a comment.
        </div>

        <!-- Comments List -->
        <div v-if="loadingComments" class="loader-wrap" style="padding:2rem">
          <div class="loader"></div>
        </div>

        <div v-else-if="comments.length === 0" class="no-comments">
          No comments yet. Be the first!
        </div>

        <div v-else class="comments-list">
          <div v-for="(c, i) in comments" :key="i" class="comment-item">
            <div class="comment-icon">◈</div>
            <div class="comment-body">
              <p class="comment-text">{{ c.comment }}</p>
            </div>
          </div>
        </div>
      </section>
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

const trailerEmbedId = computed(() => {
  const url = movie.value?.trailerUrl
  if (!url) return null
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
  return match ? match[1] : null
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

  // Load comments if logged in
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

const submitComment = async () => {
  commentError.value = ''
  if (!newComment.value.trim()) {
    commentError.value = 'Comment cannot be empty.'
    return
  }
  submitting.value = true
  try {
    const result = await addComment(id, newComment.value.trim())
    if (result.movie?.comments) {
      comments.value = result.movie.comments
    }
    newComment.value = ''
  } catch {
    commentError.value = 'Failed to post comment.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: 2rem;
  color: var(--text-muted);
  font-size: 0.85rem;
  transition: color 0.2s;
}

.back-link:hover {
  color: var(--text);
}

/* ─── MOVIE DETAIL ──────────────────────────────────────── */
.movie-detail {
  max-width: 760px;
}

.movie-meta-top {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.movie-year-badge {
  color: var(--text-muted);
  font-size: 0.875rem;
}

.movie-detail-title {
  margin-bottom: 0.5rem;
  font-size: clamp(2.5rem, 7vw, 5rem);
  line-height: 0.95;
}

.movie-detail-director {
  margin-bottom: 0;
  color: var(--text-muted);
  font-size: 0.95rem;
  font-style: italic;
}

.movie-detail-desc {
  max-width: 640px;
  color: var(--text-muted);
  font-size: 1rem;
  line-height: 1.8;
}

/* ─── TRAILER ───────────────────────────────────────────── */
.trailer-section {
  max-width: 760px;
  margin-top: 2rem;
}

.trailer-title {
  margin-bottom: 1rem;
  font-size: 2rem;
}

.trailer-wrap {
  position: relative;
  height: 0;
  padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
  background: var(--bg-3);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
}

.trailer-wrap iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* ─── COMMENTS SECTION ──────────────────────────────────── */
.comments-section {
  max-width: 640px;
  margin-top: 3rem;
}

.comments-title {
  margin-bottom: 1.5rem;
  font-size: 2rem;
}

.add-comment {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.login-prompt {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: var(--bg-2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text-muted);
  font-size: 0.875rem;
}

.auth-link {
  color: var(--accent);
}

.no-comments {
  color: var(--text-muted);
  font-size: 0.875rem;
  font-style: italic;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.comment-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.9rem 1rem;
  background: var(--bg-2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.comment-icon {
  flex-shrink: 0;
  margin-top: 4px;
  color: var(--accent);
  font-size: 0.7rem;
}

.comment-body {
  flex: 1;
}

.comment-text {
  font-size: 0.9rem;
  line-height: 1.6;
}
</style>
