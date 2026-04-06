<template>
    <div class="d-flex align-items-center justify-content-center vh-100">
        <div class="card shadow p-4" style="width: 400px;">

            <div class="text-center mb-4">
                <h2 class="fw-bold" style="color: #1B3A6B;">Dunder Mifflin</h2>
                <p class="text-muted">Dunde-sys — Internal Management System</p>
                <hr>
            </div>

            <!-- Mensaje de error -->
            <div v-if="error" class="alert alert-danger py-2 small">
                {{ error }}
            </div>

            <div class="mb-3">
                <label class="form-label fw-semibold">Email</label>
                <input type="email" class="form-control" placeholder="michael@dundermifflin.com" v-model="email" />
            </div>

            <div class="mb-4">
                <label class="form-label fw-semibold">Password</label>
                <input type="password" class="form-control" placeholder="••••••••" v-model="password" />
            </div>

            <button class="btn w-100 text-white fw-bold" style="background-color: #1B3A6B;" @click="handleLogin"
                :disabled="cargando">
                {{ cargando ? 'Signing in...' : 'Sign In' }}
            </button>

            <div class="text-center mt-3">
                <small class="text-muted">Don't have an account?
                    <RouterLink to="/register" style="color: #F5A623;">Register here</RouterLink>
                </small>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login, getPerfil } from '../api/authApi.js'

const email = ref('')
const password = ref('')
const error = ref('')
const cargando = ref(false)

const router = useRouter()

async function handleLogin() {
    try {
        cargando.value = true
        error.value = ''

        // Paso 1 — obtenemos el token
        const loginResponse = await login(email.value, password.value)
        const token = loginResponse.data.token

        // Paso 2 — guardamos el token en sessionStorage
        sessionStorage.setItem('user_token', token)

        // Paso 3 — obtenemos el perfil (el interceptor ya agrega el token solo)
        const perfilResponse = await getPerfil()
        const usuario = perfilResponse.data

        // Paso 4 — guardamos el usuario en sessionStorage
        sessionStorage.setItem('usuario', JSON.stringify({
            nombre: usuario.nombre,
            email: usuario.email
        }))

        // Paso 5 — navegamos al dashboard
        router.push('/dashboard')

    } catch (e) {
        error.value = 'Invalid email or password. Please try again.'
    } finally {
        cargando.value = false
    }
}
</script>

<style>
body {
    background-color: #F4F4F4;
}
</style>