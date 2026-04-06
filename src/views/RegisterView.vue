<template>
    <div class="d-flex align-items-center justify-content-center vh-100">
        <div class="card shadow p-4" style="width: 400px;">

            <div class="text-center mb-4">
                <h2 class="fw-bold" style="color: #1B3A6B;">Dunder Mifflin</h2>
                <p class="text-muted">Create your account</p>
                <hr>
            </div>

            <div v-if="error" class="alert alert-danger py-2 small">
                {{ error }}
            </div>

            <!-- Formulario -->
            <div class="mb-3">
                <label class="form-label fw-semibold">Full Name</label>
                <input type="text" class="form-control" placeholder="Michael Scott" v-model="nombre" />
            </div>

            <div class="mb-3">
                <label class="form-label fw-semibold">Email</label>
                <input type="email" class="form-control" placeholder="michael@dundermifflin.com" v-model="email" />
            </div>

            <div class="mb-3">
                <label class="form-label fw-semibold">Age</label>
                <input type="number" class="form-control" placeholder="40" v-model="edad" />
            </div>

            <div class="mb-4">
                <label class="form-label fw-semibold">Password</label>
                <input type="password" class="form-control" placeholder="••••••••" v-model="password" />
            </div>

            <button class="btn w-100 text-white fw-bold" style="background-color: #1B3A6B;" @click="handleRegister"
                :disabled="cargando">
                {{ cargando ? 'Registering...' : 'Register' }}
            </button>

            <div class="text-center mt-3">
                <small class="text-muted">Already have an account?
                    <RouterLink to="/" style="color: #F5A623;">Sign in here</RouterLink>
                </small>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../api/authApi.js'

const nombre = ref('')
const email = ref('')
const edad = ref('')
const password = ref('')
const error = ref('')
const cargando = ref(false)

const router = useRouter()

async function handleRegister() {
    try {
        cargando.value = true
        error.value = ''

        await register(nombre.value, email.value, password.value, edad.value)

        // Registro exitoso, mandamos al login
        router.push('/')

    } catch (e) {
        error.value = 'Registration failed. Please try again.'
    } finally {
        // Esto se ejecuta SIEMPRE, haya error o no
        cargando.value = false
    }
}
</script>

<style>
body {
    background-color: #F4F4F4;
}
</style>