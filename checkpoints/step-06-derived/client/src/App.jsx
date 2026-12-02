// App.jsx · Integration Lead: the one component that holds the shared data
import { useEffect, useState } from 'react'
import { getBooks } from './api.jsx'
import Header from './components/Header.jsx'
import StatusMessage from './components/StatusMessage.jsx'
import BookList from './components/BookList.jsx'
import StatsBar from './components/StatsBar.jsx'

export default function App() {
  // 1. STATE: the data more than one component needs
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 2. LOAD: once, when App first appears
  useEffect(() => {
    async function loadBooks() {
      const { data, error } = await getBooks()
      if (error) {
        setError(error)
      } else {
        setBooks(data)
      }
      setLoading(false)
    }
    loadBooks()
  }, [])

  // 3. WIRE: give every component what its contract asks for
  return (
    <>
      <Header title="Campus Book Store" count={books.length} />
      <main>
        <StatusMessage loading={loading} error={error} />
        <div className="layout">
          <div className="side">
            <StatsBar books={books} />
          </div>
          <BookList books={books} />
        </div>
      </main>
    </>
  )
}
