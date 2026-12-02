// AddBookForm.jsx · built by Leo (Forms team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   onAdd   function   REQUIRED
//   Calls out:  onAdd({ title, author, pages, fiction })
//               pages is a Number, fiction is a Boolean.
//               onAdd may be async. If it returns (or resolves to) true,
//               the form clears its boxes; otherwise it keeps them, so
//               the user does not lose what they typed.
// ------------------------------------------------------------------
import { useState } from 'react'

export default function AddBookForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [pages, setPages] = useState('')
  const [fiction, setFiction] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const saved = await onAdd({ title, author, pages: Number(pages), fiction })
    if (saved === true) {
      setTitle('')
      setAuthor('')
      setPages('')
      setFiction(false)
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Add a book</h2>
      <label>
        Title
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        Author
        <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />
      </label>
      <label>
        Pages
        <input type="number" min="1" value={pages} onChange={(e) => setPages(e.target.value)} required />
      </label>
      <label className="check">
        <input type="checkbox" checked={fiction} onChange={(e) => setFiction(e.target.checked)} />
        Fiction
      </label>
      <button type="submit">Add book</button>
    </form>
  )
}
