<template>
  <nav class="navbar px-4 py-3 shadow-sm" style="background-color: #1B3A6B;">
    <span class="fw-bold fs-5 text-white">Dunde-sys</span>
    <button class="btn fw-bold" style="background-color: #F5A623; color: white;" @click="handleLogout">
      Sign Out
    </button>
  </nav>

  <div class="container mt-5">
    <h3 class="fw-bold" style="color: #1B3A6B;">Welcome back, {{ nombre }} 👋</h3>
    <p class="text-muted">What would you like to manage today?</p>
    <hr>

    <div class="row mt-4 g-4">

      <div class="col-md-4">
        <div class="card shadow-sm p-4 text-center">
          <div class="fs-1">📦</div>
          <h5 class="fw-bold mt-2" style="color: #1B3A6B;">Inventory</h5>
          <p class="text-muted small">Manage paper stock and supplies</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm p-4 text-center">
          <div class="fs-1">👥</div>
          <h5 class="fw-bold mt-2" style="color: #1B3A6B;">Employees</h5>
          <p class="text-muted small">View and manage branch staff</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm p-4 text-center">
          <div class="fs-1">🧾</div>
          <h5 class="fw-bold mt-2" style="color: #1B3A6B;">Sales</h5>
          <p class="text-muted small">Track orders and clients</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm p-4 text-center">
          <div class="fs-1">📊</div>
          <h5 class="fw-bold mt-2" style="color: #1B3A6B;">Reports</h5>
          <p class="text-muted small">Monthly and annual performance</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm p-4 text-center">
          <div class="fs-1">👤</div>
          <h5 class="fw-bold mt-2" style="color: #1B3A6B;">My Profile</h5>
          <p class="text-muted small">View and edit your information</p>
          <RouterLink to="/profile" style="color: #F5A623;" class="small fw-bold">Go to profile →</RouterLink>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const nombre = ref('')
const router = useRouter()

onMounted(() => {
  // Leemos el usuario del sessionStorage
  const usuario = sessionStorage.getItem('usuario')

  if (!usuario) {
    // Si no hay sesión, regresamos al login
    router.push('/')
    return
  }

  nombre.value = JSON.parse(usuario).nombre
})

function handleLogout() {
  // Limpiamos la sesión
  sessionStorage.removeItem('usuario')
  router.push('/')
}
</script>

<style>
body {
  background-color: #F4F4F4;
}
</style>