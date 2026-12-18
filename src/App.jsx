import notes from './data/notes'
import Header from './components/Header'
import NoteList from './components/NoteList'

function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Header count={notes.length} />
        <NoteList notes={notes} />
      </div>
    </main>
  )
}

export default App
