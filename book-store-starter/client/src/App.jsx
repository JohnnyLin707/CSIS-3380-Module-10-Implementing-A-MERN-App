// App.jsx · COMPONENT GALLERY (left by the UI team)
// Every component on its own, with FAKE data and buttons that only log.
// This is how the team tested their parts. YOU (the Integration Lead)
// will replace this file with the real app in Steps 05 to 10.
import Header from './components/Header.jsx'
import StatusMessage from './components/StatusMessage.jsx'
import AddBookForm from './components/AddBookForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import BookList from './components/BookList.jsx'
import StatsBar from './components/StatsBar.jsx'
import sampleBooks from './dev/sampleBooks.jsx'

export default function App() {
  return (
    <>
      <Header title="Component Gallery" count={sampleBooks.length} />
      <main>
        <p className="gallery-note">
          Fake data only. Buttons log to the Console (F12). Nothing is saved.
        </p>

        <p className="gallery-label">StatusMessage · loading</p>
        <StatusMessage loading={true} error={null} />
        <p className="gallery-label">StatusMessage · error</p>
        <StatusMessage loading={false} error="Cannot reach the API." />

        <div className="layout">
          <div className="side">
            <p className="gallery-label">AddBookForm</p>
            <AddBookForm onAdd={(book) => console.log('onAdd', book)} />
            <p className="gallery-label">StatsBar</p>
            <StatsBar books={sampleBooks} />
          </div>
          <div>
            <p className="gallery-label">FilterBar</p>
            <FilterBar value="all" onChange={(value) => console.log('onChange', value)} />
            <p className="gallery-label">BookList + BookCard</p>
            <BookList
              books={sampleBooks}
              onToggleFiction={(book) => console.log('onToggleFiction', book)}
              onDelete={(id) => console.log('onDelete', id)}
            />
          </div>
        </div>
      </main>
    </>
  )
}
