// api.jsx · the ONE place where the app talks to the Book Store API.
// Components never call fetch. App.jsx imports these four functions.
const API_URL = import.meta.env.VITE_API_URL

if (!API_URL) {
  throw new Error('Missing VITE_API_URL: check client/.env, then restart npm run dev.')
}

// Sends one request and always gives back { data, error }.
// error is a message for the user, or null when it worked.
async function request(path, method = 'GET', body) {
  try {
    const res = await fetch(API_URL + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    })
    const data = res.status === 204 ? null : await res.json()   // 204 = done, no body
    if (!res.ok) {
      return { data: null, error: data?.error?.message || data?.message || `Error ${res.status}` }
    }
    return { data, error: null }
  } catch {
    return { data: null, error: 'Cannot reach the API. Is book-api running?' }
  }
}

export function getBooks() {
  return request('/api/books')
}

export function addBook(book) {
  return request('/api/books', 'POST', book)
}

export function updateBook(id, book) {
  return request(`/api/books/${id}`, 'PUT', book)
}

export function deleteBook(id) {
  return request(`/api/books/${id}`, 'DELETE')
}
