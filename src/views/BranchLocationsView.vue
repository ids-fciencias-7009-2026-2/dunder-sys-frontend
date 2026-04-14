<template>
    <!-- Navbar -->
    <nav class="navbar px-4 py-3 shadow-sm" style="background-color: #1B3A6B;">
        <span class="fw-bold fs-5 text-white">Dunde-sys</span>
        <button class="btn fw-bold" style="background-color: #F5A623; color: white;" @click="goBack">
            ← Back to Dashboard
        </button>
    </nav>

    <div class="container mt-4">
        <h4 class="fw-bold" style="color: #1B3A6B;">📍 Branch Locations</h4>
        <p class="text-muted">All active Dunder Mifflin offices across the country</p>
        <hr>

        <div id="map" style="height: 500px; border-radius: 12px;"></div>

        <div class="row mt-4 g-3">
            <div class="col-md-4" v-for="sucursal in sucursales" :key="sucursal.id">
                <div class="card shadow-sm p-3">
                    <h6 class="fw-bold" style="color: #1B3A6B;">🏢 {{ sucursal.nombre }}</h6>
                    <p class="text-muted small mb-0">Manager: {{ sucursal.gerente }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import L, { marker } from 'leaflet'

const router = useRouter()
let map = null  // guardamos la instancia del mapa

const sucursales = ref([
    { id: 1, nombre: 'CDMX', gerente: 'Michael Scott', lat: 19.4326, lng: -99.1332 },
    { id: 2, nombre: 'Morelos', gerente: 'Dwight Schrute', lat: 18.9242, lng: -99.2216 },
    { id: 3, nombre: 'Edomex', gerente: 'Jim Halpert', lat: 19.2938, lng: -99.6531 },
    { id: 4, nombre: 'Querétaro', gerente: 'Pam Beesly', lat: 20.5888, lng: -100.3899 },
    { id: 5, nombre: 'Pachuca', gerente: 'Kevin Malone', lat: 20.1011, lng: -98.7591 }
])

onMounted(() => {
    // Inicializamos el mapa en el div con id="map"
    map = L.map('map').setView([19.4326, -99.1332], 8)

    // Capa de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    // Agregamos un marcador por cada sucursal
    sucursales.value.forEach(sucursal => {
        const marker = L.marker([sucursal.lat, sucursal.lng])
            .addTo(map)
            .bindPopup(`
        <strong>🏢 ${sucursal.nombre}</strong><br>
        Manager: ${sucursal.gerente}
      `)
        marker.on('click', () => {
            map.setView([sucursal.lat, sucursal.lng], 17)
        })
    })

})

// Importante: destruimos el mapa al salir de la vista
// para evitar errores si regresamos a esta página
onUnmounted(() => {
    if (map) {
        map.remove()
        map = null
    }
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