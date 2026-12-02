// BookList.jsx · built by Priya (Lists team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   books             array      REQUIRED, the books to show
//               onToggleFiction   function   optional, passed on to every BookCard
//               onDelete          function   optional, passed on to every BookCard
//   Calls out:  nothing itself; each BookCard calls the functions.
// ------------------------------------------------------------------
import BookCard from './BookCard.jsx'

export default function BookList({ books, onToggleFiction, onDelete }) {
  if (books.length === 0) {
    return <p className="empty">No books to show.</p>
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard
          key={book._id}
          book={book}
          onToggleFiction={onToggleFiction}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
