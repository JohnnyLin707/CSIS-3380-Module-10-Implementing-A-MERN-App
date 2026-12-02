// StatsBar.jsx · built by Maya (UI team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   books   array   REQUIRED, ALL the books in the store
//   Calls out:  nothing (display only)
//   It works the numbers out itself from the array it is given.
// ------------------------------------------------------------------
export default function StatsBar({ books }) {
  const fiction = books.filter((book) => book.fiction).length
  const totalPages = books.reduce((sum, book) => sum + book.pages, 0)
  const average = books.length === 0 ? 0 : Math.round(totalPages / books.length)

  return (
    <section className="panel">
      <h2>Store stats</h2>
      <div className="stats">
        <div className="stat"><strong>{fiction}</strong><span>fiction</span></div>
        <div className="stat"><strong>{books.length - fiction}</strong><span>non-fiction</span></div>
        <div className="stat"><strong>{totalPages}</strong><span>pages in total</span></div>
        <div className="stat"><strong>{average}</strong><span>pages on average</span></div>
      </div>
    </section>
  )
}
