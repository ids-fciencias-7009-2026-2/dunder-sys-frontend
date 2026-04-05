<template>
    <div class="d-flex align-items-center justify-content-center vh-100">
        <div class="card shadow p-4" style="width: 400px;">

            <div class="text-center mb-4">
                <h2 class="fw-bold" style="color: #1B3A6B;">Dunder Mifflin</h2>
                <p class="text-muted">Create your account</p>
                <hr>
            </div>

            <div class="mb-3">
                <label class="form-label fw-semibold">Full Name</label>
                <input type="text" class="form-control" placeholder="Michael Scott" />
            </div>

            <div class="mb-3">
                <label class="form-label fw-semibold">Email</label>
                <input type="email" class="form-control" placeholder="michael@dundermifflin.com" />
            </div>

            <div class="mb-4">
                <label class="form-label fw-semibold">Password</label>
                <input type="password" class="form-control" placeholder="••••••••" />
            </div>

            <button class="btn w-100 text-white fw-bold" style="background-color: #1B3A6B;">
                Register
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
</script>

<style>
body {
    background-color: #F4F4F4;
}
</style>