<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h2 class="modal-title">{{ isEdit ? 'Edit Movie' : 'Add Movie' }}</h2>
        <button class="modal-close" @click="$emit('close')">✕</button>
      </div>

      <div class="modal-body">
        <div v-if="error" class="alert alert-error">{{ error }}</div>

        <div class="form-group">
          <label class="form-label">Title</label>
          <input v-model="form.title" class="form-input" placeholder="e.g. Blade Runner" />
        </div>
        <div class="form-group">
          <label class="form-label">Director</label>
          <input v-model="form.director" class="form-input" placeholder="e.g. Ridley Scott" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Year</label>
            <input v-model.number="form.year" type="number" class="form-input" placeholder="e.g. 1982" />
          </div>
          <div class="form-group">
            <label class="form-label">Genre</label>
            <input v-model="form.genre" class="form-input" placeholder="e.g. Sci-Fi" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea v-model="form.description" class="form-textarea" placeholder="Brief synopsis..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Trailer URL <span class="form-hint-inline">(YouTube link, optional)</span></label>
          <input v-model="form.trailerUrl" class="form-input" placeholder="e.g. https://www.youtube.com/watch?v=abc123" />
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn btn-ghost" @click="$emit('close')">Cancel</button>
        <button class="btn btn-primary" :disabled="loading" @click="submit">
          {{ loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Movie' }}
        </button>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, watch } from 'vue'
import { addMovie, updateMovie } from '../utils/api'

const props = defineProps({
  movie: { type: Object, default: null },
})
const emit = defineEmits(['close', 'saved'])

const isEdit = !!props.movie
const loading = ref(false)
const error = ref('')

const form = ref({
  title: props.movie?.title || '',
  director: props.movie?.director || '',
  year: props.movie?.year || '',
  genre: props.movie?.genre || '',
  description: props.movie?.description || '',
  trailerUrl: props.movie?.trailerUrl || '',
})

const submit = async () => {
  error.value = ''
  const { title, director, year, genre, description } = form.value
  if (!title || !director || !year || !genre || !description) {
    error.value = 'All fields are required.'
    return
  }
  loading.value = true
  try {
    const result = isEdit
      ? await updateMovie(props.movie._id, form.value)
      : await addMovie(form.value)


    const movieData = result.movie || result

    console.log("Saved movie:", movieData)

    if (result.message?.toLowerCase().includes('failed') || result.error) {
      error.value = result.message || 'Something went wrong.'
    } else {
      emit('saved')
    }
  } catch {
    error.value = 'Network error. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.form-row { 
	display: grid; 
	grid-template-columns: 1fr 1fr; 
	gap: 0.75rem; 
}
.form-hint-inline { 
	font-size: 0.75rem; 
	color: var(--text-muted); 
	font-weight: 300; 
}
</style>
