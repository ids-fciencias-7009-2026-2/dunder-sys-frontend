<template>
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

        <div class="d-flex gap-2 mb-3">
            <button class="btn btn-sm fw-bold text-white" style="background-color: #1B3A6B;" @click="resetView">
                🏫 Reset a Facultad de Ciencias
            </button>
            <button class="btn btn-sm fw-bold text-white" style="background-color: #1B3A6B;" @click="miUbicacion">
                📱 Mi ubicación
            </button>
        </div>

        <div class="alert py-2" style="background-color: #f0f4ff; border: 1px solid #1B3A6B;">
            <small class="fw-semibold" style="color: #1B3A6B;">
                📌 Nuevo marcador —
                <span v-if="nuevaMarcador.lat !== null">
                    Lat: {{ nuevaMarcador.lat }} | Lng: {{ nuevaMarcador.lng }}
                </span>
                <span v-else class="text-muted">
                    Haz click en el mapa para agregar un marcador
                </span>
            </small>
        </div>

        <!-- Mapa -->
        <div id="map" style="height: 500px; border-radius: 12px;"></div>

        <!-- Lista de sucursales -->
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
import L from 'leaflet'

const router = useRouter()
let map = null
let marcadorNuevo = null

const FACULTAD_CIENCIAS = { lat: 19.3233, lng: -99.1772, zoom: 16 }

// Variable reactiva que muestra lat/lng en pantalla
const nuevaMarcador = ref({ lat: null, lng: null })

const sucursales = ref([
    { id: 1, nombre: 'CDMX', gerente: 'Michael Scott', lat: "19.4326", lng: "-99.1332" },
    { id: 2, nombre: 'Morelos', gerente: 'Dwight Schrute', lat: 18.9242, lng: -99.2216 },
    { id: 3, nombre: 'Edomex', gerente: 'Jim Halpert', lat: 19.2938, lng: -99.6531 },
    { id: 4, nombre: 'Querétaro', gerente: 'Pam Beesly', lat: 20.5888, lng: -100.3899 },
    { id: 5, nombre: 'Pachuca', gerente: 'Kevin Malone', lat: 20.1011, lng: -98.7591 }
])

onMounted(() => {
    map = L.map('map').setView([19.4326, -99.1332], 7)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    // Marcadores de sucursales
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

    // Click en el mapa para agregar marcador
    map.on('click', (e) => {
        const { lat, lng } = e.latlng

        // Si ya existe un marcador nuevo, lo eliminamos primero
        if (marcadorNuevo) {
            map.removeLayer(marcadorNuevo)
        }

        // Creamos el nuevo marcador
        marcadorNuevo = L.marker([lat, lng])
            .addTo(map)
            .bindPopup(`
        <strong>📌 Nuevo marcador</strong><br>
        Lat: ${lat.toFixed(6)}<br>
        Lng: ${lng.toFixed(6)}
      `)
            .openPopup()

        // Actualizamos la variable reactiva → Vue actualiza el texto automáticamente
        nuevaMarcador.value = {
            lat: lat.toFixed(6),
            lng: lng.toFixed(6)
        }
    })
})

onUnmounted(() => {
    if (map) {
        map.remove()
        map = null
    }
})

function resetView() {
    // Eliminamos el marcador nuevo si existe
    if (marcadorNuevo) {
        map.removeLayer(marcadorNuevo)
        marcadorNuevo = null
    }

    // Reseteamos la variable reactiva
    nuevaMarcador.value = { lat: null, lng: null }

    // Volvemos a la Facultad de Ciencias
    map.setView([FACULTAD_CIENCIAS.lat, FACULTAD_CIENCIAS.lng], FACULTAD_CIENCIAS.zoom)
}

function miUbicacion() {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude
            const lng = position.coords.longitude

            // Eliminamos marcador anterior si existe
            if (marcadorNuevo) {
                map.removeLayer(marcadorNuevo)
            }

            // Creamos marcador en nuestra ubicación
            marcadorNuevo = L.marker([lat, lng])
                .addTo(map)
                .bindPopup(`
          <strong>📱 Mi ubicación</strong><br>
          Lat: ${lat.toFixed(6)}<br>
          Lng: ${lng.toFixed(6)}
        `)
                .openPopup()

            // Actualizamos variable reactiva
            nuevaMarcador.value = {
                lat: lat.toFixed(6),
                lng: lng.toFixed(6)
            }

            // Hacemos zoom a nuestra ubicación
            map.setView([lat, lng], 17)
        },
        (error) => {
            alert('No se pudo obtener tu ubicación. Verifica los permisos del navegador.')
            console.error('Geolocation error:', error)
        }
    )
}

function goBack() {
    router.push('/dashboard')
}
</script>

<style>
body {
    background-color: #F4F4F4;
}
</style>