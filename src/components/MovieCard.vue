<template>
  <div class="movie-card card">

    <!-- Trailer area (only if trailerUrl exists) -->
    <div v-if="embedId" class="trailer-area">
      <!-- Thumbnail + play button -->
      <div v-if="!playing" class="trailer-thumb" @click.prevent="playing = true">
        <img
          :src="`https://img.youtube.com/vi/${embedId}/hqdefault.jpg`"
          :alt="`${movie.title} trailer thumbnail`"
          class="thumb-img"
        />
        <div class="play-btn">
          <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
        <div class="trailer-label">▶ Trailer</div>
      </div>

      <!-- Iframe after clicked -->
      <div v-else class="trailer-embed">
        <iframe
          :src="`https://www.youtube.com/embed/${embedId}?autoplay=1`"
          title="Trailer"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    </div>

    <!-- Card body links to detail page -->
    <RouterLink :to="`/movies/${movie._id}`" class="movie-card-body">
      <div class="movie-card-top">
        <span class="tag">{{ movie.genre }}</span>
        <span class="movie-year">{{ movie.year }}</span>
      </div>
      <h3 class="movie-title">{{ movie.title }}</h3>
      <p class="movie-director">dir. {{ movie.director }}</p>
      <p class="movie-desc">{{ truncate(movie.description, 100) }}</p>
    </RouterLink>

    <div class="movie-card-footer">
      <RouterLink :to="`/movies/${movie._id}`" class="view-movie">View Movie →</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const playing = ref(false)

const embedId = computed(() => {
  const url = props.movie?.trailerUrl
  if (!url) return null
  // Handles standard, shared, and embed YouTube URLs
  const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)
  return match ? match[1] : null
})

const truncate = (text, len) =>
  text?.length > len ? text.slice(0, len) + '…' : text
</script>

<style scoped>
.movie-card {
  display: flex;
  flex-direction: column;
  cursor: default;
}

/* TRAILER */
.trailer-area {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--border);
}

.trailer-thumb {
  width: 100%;
  height: 100%;
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.65);
  transition: filter 0.2s;
}

.trailer-thumb:hover .thumb-img {
  filter: brightness(0.5);
}

.play-btn {
  position: absolute;
  width: 56px;
  height: 56px;
  background: rgba(232, 197, 71, 0.92);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0a0a0b;
  transition: transform 0.2s, background 0.2s;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.trailer-thumb:hover .play-btn {
  transform: scale(1.1);
  background: var(--accent);
}

.trailer-label {
  position: absolute;
  bottom: 0.6rem;
  left: 0.75rem;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
}

.trailer-embed {
  width: 100%;
  height: 100%;
}

.trailer-embed iframe {
  width: 100%;
  height: 100%;
  display: block;
}

/* CARD BODY */
.movie-card-body {
  padding: 1.25rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  text-decoration: none;
}

.movie-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.movie-year {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.movie-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.5rem;
  letter-spacing: 0.03em;
  color: var(--text);
  line-height: 1.1;
  transition: color 0.2s;
}

.movie-card-body:hover .movie-title {
  color: var(--accent);
}

.movie-director {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-style: italic;
}

.movie-desc {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.5;
  flex: 1;
}

.movie-card-footer {
  padding: 0.75rem 1.25rem;
  border-top: 1px solid var(--border);
}

.view-movie {
  font-size: 0.8rem;
  color: var(--accent);
  font-weight: 500;
  letter-spacing: 0.04em;
  text-decoration: none;
}
</style>