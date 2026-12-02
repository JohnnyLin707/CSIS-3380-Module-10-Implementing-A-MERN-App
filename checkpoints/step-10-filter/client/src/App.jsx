// App.jsx · Integration Lead: the one component that holds the shared data
import { useEffect, useState } from 'react'
import { getBooks, addBook, updateBook, deleteBook } from './api.jsx'
import Header from './components/Header.jsx'
import StatusMessage from './components/StatusMessage.jsx'
import AddBookForm from './components/AddBookForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import BookList from './components/BookList.jsx'
import StatsBar from './components/StatsBar.jsx'

export default function App() {
  // 1. STATE: the data more than one component needs
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')    // 'all' | 'fiction' | 'nonfiction'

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

  // 3. HANDLERS: what App does when a component reports an event
  async function handleAdd(newBook) {
    const { data, error } = await addBook(newBook)
    if (error) {
      setError(error)
      return false              // AddBookForm keeps what the user typed
    }
    setBooks([...books, data])  // data = the saved book, with its new _id
    setError(null)
    return true                 // AddBookForm clears its boxes
  }

  async function handleDelete(id) {
    const { error } = await deleteBook(id)
    if (error) {
      setError(error)
      return
    }
    setBooks(books.filter((book) => book._id !== id))
    setError(null)
  }

  async function handleToggleFiction(book) {
    const changed = { ...book, fiction: !book.fiction }       // a copy, never edit state
    const { data, error } = await updateBook(book._id, changed)
    if (error) {
      setError(error)
      return
    }
    setBooks(books.map((b) => (b._id === data._id ? data : b)))
    setError(null)
  }

  // 4. DERIVED: worked out from state on every render, never stored
  const visibleBooks = books.filter((book) => {
    if (filter === 'fiction') return book.fiction
    if (filter === 'nonfiction') return !book.fiction
    return true                                  // 'all'
  })

  // 5. WIRE: give every component what its contract asks for
  return (
    <>
      <Header title="Campus Book Store" count={books.length} />
      <main>
        <StatusMessage loading={loading} error={error} />
        <div className="layout">
          <div className="side">
            <AddBookForm onAdd={handleAdd} />
            <StatsBar books={books} />
          </div>
          <div>
            <FilterBar value={filter} onChange={setFilter} />
            <BookList
              books={visibleBooks}
              onToggleFiction={handleToggleFiction}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>
    </>
  )
}
