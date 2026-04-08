import apiClient from './axios.js'

export function register(nombre, email, password, edad) {
  return apiClient.post('/usuarios/register', {
    "nombre":nombre,
    "email":email,
    password,
    edad
  })
}

export function login(email, password) {
  return apiClient.post('/usuarios/login', { email, password })
}

export function getPerfil() {
  return apiClient.get('/usuarios/me')
}

export function logout(){
  return apiClient.post('/usuarios/logout')
}