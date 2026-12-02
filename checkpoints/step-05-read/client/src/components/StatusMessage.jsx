// StatusMessage.jsx · built by Sam (UX team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   loading  boolean        true while the books are loading
//               error    string | null  a message to show, or null
//   Calls out:  nothing (display only)
//   Shows nothing at all when loading is false and error is null.
// ------------------------------------------------------------------
export default function StatusMessage({ loading, error }) {
  if (loading) {
    return <p className="status loading">Loading books…</p>
  }
  if (error) {
    return <p className="status error">⚠ {error}</p>
  }
  return null
}
