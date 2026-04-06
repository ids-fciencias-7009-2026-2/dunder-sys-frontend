import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor de request
// Se ejecuta ANTES de cada petición
apiClient.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('user_token')

  if (token) {
    config.headers['Authorization'] = token
  }

  return config
})

export default apiClient