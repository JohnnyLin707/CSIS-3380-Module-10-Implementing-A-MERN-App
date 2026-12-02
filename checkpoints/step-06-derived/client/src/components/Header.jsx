// Header.jsx · built by Maya (UI team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   title   string   the store name shown in the bar
//               count   number   how many books the store has
//   Calls out:  nothing (display only)
// ------------------------------------------------------------------
export default function Header({ title, count }) {
  return (
    <header className="header">
      <span className="logo">📚</span>
      <h1>{title}</h1>
      <span className="count">{count} {count === 1 ? 'book' : 'books'}</span>
    </header>
  )
}
