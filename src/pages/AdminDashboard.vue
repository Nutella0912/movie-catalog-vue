<template>
  <div class="page-wide">
    <div class="page-header dash-header">
      <div>
        <h1 class="page-title">Admin Dashboard</h1>
        <p class="page-subtitle">Manage the full movie catalog</p>
      </div>
      <button class="btn btn-primary" @click="openAdd">+ Add Movie</button>
    </div>

    <div v-if="loading" class="loader-wrap"><div class="loader"></div></div>

    <div v-else-if="error" class="alert alert-error">{{ error }}</div>

    <div v-else>
      <div class="table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Director</th>
              <th>Year</th>
              <th>Genre</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="movies.length === 0">
              <td colspan="5" class="empty-row">No movies yet. Add one!</td>
            </tr>
            <tr v-for="movie in movies" :key="movie._id">
              <td class="td-title">{{ movie.title }}</td>
              <td class="td-muted">{{ movie.director }}</td>
              <td class="td-muted">{{ movie.year }}</td>
              <td><span class="tag">{{ movie.genre }}</span></td>
              <td class="td-actions">
                <button class="btn btn-ghost btn-sm" @click="openEdit(movie)">Edit</button>
                <button class="btn btn-danger btn-sm" @click="confirmDelete(movie)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add / Edit Modal -->
    <MovieForm
      v-if="showForm"
      :movie="editingMovie"
      @close="closeForm"
      @saved="onSaved"
    />

    <!-- Delete Confirm Modal -->
    <div v-if="deletingMovie" class="modal-overlay" @click.self="deletingMovie = null">
      <div class="modal">
        <div class="modal-header">
          <h2 class="modal-title">Delete Movie</h2>
          <button class="modal-close" @click="deletingMovie = null">✕</button>
        </div>
        <div class="modal-body">
          <p>Are you sure you want to delete <strong>{{ deletingMovie.title }}</strong>? This cannot be undone.</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-ghost" @click="deletingMovie = null">Cancel</button>
          <button class="btn btn-danger" :disabled="deleting" @click="doDelete">
            {{ deleting ? 'Deleting...' : 'Delete' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <Transition name="fade">
      <div v-if="toast" class="toast" :class="toast.type">{{ toast.msg }}</div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MovieForm from '../components/MovieForm.vue'
import { getMovies, deleteMovie } from '../utils/api.js'

const movies = ref([])
const loading = ref(true)
const error = ref('')
const showForm = ref(false)
const editingMovie = ref(null)
const deletingMovie = ref(null)
const deleting = ref(false)
const toast = ref(null)

const fetchMovies = async () => {
  loading.value = true
  try {
    const data = await getMovies()
    movies.value = data.movies || []
  } catch {
    error.value = 'Failed to load movies.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchMovies)

const openAdd = () => { editingMovie.value = null; showForm.value = true }
const openEdit = (movie) => { editingMovie.value = movie; showForm.value = true }
const closeForm = () => { showForm.value = false; editingMovie.value = null }

const onSaved = async () => {
  closeForm()
  await fetchMovies()
  showToast('Movie saved successfully!', 'success')
}

const confirmDelete = (movie) => { deletingMovie.value = movie }

const doDelete = async () => {
  deleting.value = true
  try {
    await deleteMovie(deletingMovie.value._id)
    deletingMovie.value = null
    await fetchMovies()
    showToast('Movie deleted.', 'success')
  } catch {
    showToast('Failed to delete.', 'error')
  } finally {
    deleting.value = false
  }
}

const showToast = (msg, type = 'success') => {
  toast.value = { msg, type }
  setTimeout(() => (toast.value = null), 3000)
}
</script>

<style scoped>
.dash-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

/* ─── ADMIN TABLE ───────────────────────────────────────── */
.table-wrap {
  overflow-x: auto;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.admin-table th {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--border);
  color: var(--text-muted);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.admin-table td {
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
}

.admin-table tr:last-child td {
  border-bottom: none;
}

.admin-table tr:hover td {
  background: var(--bg-2);
}

.td-title {
  font-weight: 500;
}

.td-muted {
  color: var(--text-muted);
}

.td-actions {
  display: flex;
  gap: 0.5rem;
}

.empty-row {
  padding: 3rem;
  color: var(--text-muted);
  font-style: italic;
  text-align: center;
}

/* ─── TOAST NOTIFICATIONS ───────────────────────────────── */
.toast {
  position: fixed;
  right: 2rem;
  bottom: 2rem;
  z-index: 300;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  font-size: 0.875rem;
  font-weight: 500;
}

.toast.success {
  background: #1a3d1a;
  border: 1px solid rgba(71, 185, 71, 0.3);
  color: #5cd65c;
}

.toast.error {
  background: rgba(232, 71, 71, 0.15);
  border: 1px solid rgba(232, 71, 71, 0.3);
  color: var(--red);
}
</style>