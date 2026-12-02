// BookCard.jsx · built by Priya (Lists team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   book              object     { _id, title, author, pages, fiction }
//               onToggleFiction   function   optional
//               onDelete          function   optional
//   Calls out:  onToggleFiction(book)   <- the WHOLE book object
//               onDelete(book._id)      <- only the id
//   A button only appears if its function was passed in.
// ------------------------------------------------------------------
export default function BookCard({ book, onToggleFiction, onDelete }) {
  return (
    <article className="book-card">
      <span className={book.fiction ? 'badge fiction' : 'badge nonfiction'}>
        {book.fiction ? 'Fiction' : 'Non-fiction'}
      </span>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.pages} pages</p>
      {(onToggleFiction || onDelete) && (
        <div className="actions">
          {onToggleFiction && (
            <button className="secondary" onClick={() => onToggleFiction(book)}>
              Mark as {book.fiction ? 'non-fiction' : 'fiction'}
            </button>
          )}
          {onDelete && (
            <button className="danger" onClick={() => onDelete(book._id)}>
              Delete
            </button>
          )}
        </div>
      )}
    </article>
  )
}
