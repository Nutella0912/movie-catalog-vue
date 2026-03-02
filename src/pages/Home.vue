<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <div class="hero-eyebrow">Welcome to</div>
        <h1 class="hero-title">CINELOG</h1>
        <p class="hero-sub">
          Discover, explore, and catalog the world of cinema.
          Browse our collection or share your thoughts on any film.
        </p>
        <div class="hero-actions">
          <RouterLink to="/movies" class="btn btn-primary">Browse Catalog</RouterLink>
          <RouterLink v-if="!auth.isLoggedIn" to="/register" class="btn btn-ghost">
            Create Account
          </RouterLink>
        </div>
      </div>
      <div class="hero-visual">
        <div class="film-strip">
          <div v-for="n in 8" :key="n" class="film-frame">
            <div class="film-perf top"></div>
            <div class="film-inner"></div>
            <div class="film-perf bottom"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="features page">
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">◉</div>
          <h3>Browse Movies</h3>
          <p>Explore our growing catalog of films across all genres and eras.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">◈</div>
          <h3>Leave Comments</h3>
          <p>Share your take on any film. Sign in to join the conversation.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">◇</div>
          <h3>Admin Tools</h3>
          <p>Admins can add, edit, and manage the entire movie catalog.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
</script>

<style scoped>
.home {
  overflow: hidden;
}

/* ─── HERO SECTION ──────────────────────────────────────── */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 3rem;
  max-width: 1200px;
  min-height: calc(100vh - 60px);
  margin: 0 auto;
  padding: 3rem 1.5rem;
}

@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
    padding-top: 3rem;
  }
}

.hero-eyebrow {
  margin-bottom: 0.5rem;
  color: var(--accent);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.hero-title {
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #e8e6e0 0%, #7a7870 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: var(--text);
  font-size: clamp(5rem, 12vw, 9rem);
  line-height: 0.9;
}

.hero-sub {
  max-width: 400px;
  margin-bottom: 2rem;
  color: var(--text-muted);
  font-size: 1rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

/* ─── FILM STRIP VISUAL ─────────────────────────────────── */
.hero-visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .hero-visual {
    display: none;
  }
}

.film-strip {
  display: flex;
  flex-direction: column;
  gap: 2px;
  border: 1px solid var(--border-2);
  border-radius: 4px;
  overflow: hidden;
}

.film-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 200px;
  background: var(--bg-3);
}

.film-perf {
  height: 8px;
  background: var(--bg);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.film-inner {
  height: 40px;
  background: linear-gradient(135deg, var(--bg-3), var(--bg-2));
  opacity: 0.7;
}

/* ─── FEATURES SECTION ──────────────────────────────────── */
.features {
  padding-top: 1rem !important;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.feature-card {
  padding: 1.75rem;
  background: var(--bg-2);
  border: 1px solid var(--border);
  border-radius: 8px;
}

.feature-icon {
  margin-bottom: 0.75rem;
  color: var(--accent);
  font-size: 1.5rem;
}

.feature-card h3 {
  margin-bottom: 0.4rem;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.3rem;
}

.feature-card p {
  color: var(--text-muted);
  font-size: 0.875rem;
  line-height: 1.6;
}
</style>