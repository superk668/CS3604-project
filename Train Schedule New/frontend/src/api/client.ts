import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 8000
})

client.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  cfg.headers['Content-Type'] = 'application/json'
  return cfg
})

client.interceptors.response.use(
  res => res,
  err => {
    return Promise.reject(err)
  }
)

export default client
