<template>
  <div class="d-flex align-items-center justify-content-center vh-100">
    <div class="card shadow p-4" style="width: 400px;">

      <div class="text-center mb-4">
        <h2 class="fw-bold" style="color: #1B3A6B;">Dunder Mifflin</h2>
        <p class="text-muted">Employee Profile</p>
        <hr>
      </div>

      <div class="text-center mb-4">
        <div class="rounded-circle d-inline-flex align-items-center justify-content-center text-white fw-bold"
          style="width:80px; height:80px; background-color:#1B3A6B; font-size:2rem;">
          {{ inicial }}
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold text-muted">Full Name</label>
        <p class="fw-bold fs-5">{{ usuario.nombre }}</p>
      </div>

      <div class="mb-4">
        <label class="form-label fw-semibold text-muted">Email</label>
        <p class="fw-bold">{{ usuario.email }}</p>
      </div>

      <hr>

      <button class="btn w-100 fw-bold" style="background-color: #1B3A6B; color: white;" @click="goBack">
        ← Back to Dashboard
      </button>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const usuario = ref({ nombre: '', email: '' })

// computed — se recalcula automáticamente cuando usuario cambia
const inicial = computed(() => {
  return usuario.value.nombre ? usuario.value.nombre.charAt(0).toUpperCase() : '?'
})

onMounted(() => {
  const data = sessionStorage.getItem('usuario')

  if (!data) {
    router.push('/')
    return
  }

  usuario.value = JSON.parse(data)
})

function goBack() {
  router.push('/dashboard')
}
</script>

<style>
body {
  background-color: #F4F4F4;
}
</style>