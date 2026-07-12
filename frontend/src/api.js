export const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

async function getJSON(path, { timeout = 6000 } = {}) {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeout)
  try {
    const res = await fetch(`${API_BASE}${path}`, { signal: controller.signal })
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(id)
  }
}

export async function fetchStatus() {
  return getJSON('/status/', { timeout: 4000 })
}

export async function fetchSkills() {
  return getJSON('/skills/')
}

export async function fetchProjects() {
  return getJSON('/projects/')
}

export async function fetchEducation() {
  return getJSON('/education/')
}

export async function postContactMessage(payload) {
  const res = await fetch(`${API_BASE}/contact/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const firstError = Object.values(data)?.[0]
    throw new Error(Array.isArray(firstError) ? firstError[0] : 'Could not send message.')
  }
  return data
}
