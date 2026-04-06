<template>
    <div class="login-container d-flex align-items-center justify-content-center vh-100">
        <div class="card shadow p-4" style="width: 400px;">

            <div class="text-center mb-4">
                <h2 class="fw-bold" style="color: #1B3A6B;">Dunder Mifflin</h2>
                <p class="text-muted">Dunde-sys — Internal Management System</p>
                <hr>
            </div>

            <div class="mb-3">
                <label class="form-label fw-semibold">Email</label>
                <input type="email" class="form-control" placeholder="michael@dundermifflin.com" v-model="email" />
            </div>

            <div class="mb-4">
                <label class="form-label fw-semibold">Password</label>
                <input type="password" class="form-control" placeholder="••••••••" v-model="password" />
            </div>

            <button class="btn w-100 text-white fw-bold" style="background-color: #1B3A6B;" @click="handleLogin">
                Sign In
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

const email = ref('')
const password = ref('')
const router = useRouter()

function handleLogin() {
    const usuarioFalso = {
        nombre: 'Michael Scott',
        email: email.value
    }

    sessionStorage.setItem('usuario', JSON.stringify(usuarioFalso))

    // Navegamos al dashboard
    router.push('/dashboard')
}
</script>

<style>
body {
    background-color: #F4F4F4;
}
</style>