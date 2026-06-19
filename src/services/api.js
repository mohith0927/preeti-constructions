import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

const apiOrigin = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '')

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('preeti_admin_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export async function fetchProjects() {
  const { data } = await api.get('/projects')
  return data.projects
}

export async function fetchDashboardStats() {
  const { data } = await api.get('/dashboard/stats')
  return data.stats
}

export async function submitInquiry(payload) {
  const { data } = await api.post('/inquiries', payload)
  return data
}

export async function loginAdmin(credentials) {
  const { data } = await api.post('/auth/login', credentials)
  return data
}

export async function fetchInquiries() {
  const { data } = await api.get('/inquiries')
  return data.inquiries
}

export async function updateInquiryStatus(id, status) {
  const { data } = await api.patch(`/inquiries/${id}/status`, { status })
  return data.inquiry
}

export async function deleteInquiry(id) {
  const { data } = await api.delete(`/inquiries/${id}`)
  return data
}

export async function createProject(payload) {
  const { data } = await api.post('/projects', payload)
  return data.project
}

export async function updateProject(id, payload) {
  const { data } = await api.put(`/projects/${id}`, payload)
  return data.project
}

export async function updateProjectProgress(id, progress) {
  const { data } = await api.patch(`/projects/${id}/progress`, { progress })
  return data.project
}

export async function deleteProject(id) {
  const { data } = await api.delete(`/projects/${id}`)
  return data
}

export async function uploadProjectImage(file) {
  const formData = new FormData()
  formData.append('image', file)
  const { data } = await api.post('/projects/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data.image
}

export function getAssetUrl(path) {
  if (!path || path.startsWith('http') || path.startsWith('data:')) {
    return path
  }

  return `${apiOrigin}${path}`
}

export default api
