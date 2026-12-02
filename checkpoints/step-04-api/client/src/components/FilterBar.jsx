// FilterBar.jsx · built by Sam (UX team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   value     'all' | 'fiction' | 'nonfiction'   which button is active
//               onChange  function                         REQUIRED
//   Calls out:  onChange(newValue) when a button is clicked
//   FilterBar does NOT filter anything itself. It only reports the choice.
// ------------------------------------------------------------------
const OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'fiction', label: 'Fiction' },
  { value: 'nonfiction', label: 'Non-fiction' },
]

export default function FilterBar({ value, onChange }) {
  return (
    <div className="filter">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          className={option.value === value ? 'active' : ''}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
