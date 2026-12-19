import { useState } from 'react'
import initialNotes from './data/notes'
import Header from './components/Header'
import NoteList from './components/NoteList'

function App() {
  const [notes, setNotes] = useState(initialNotes)

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: 'New Note',
      body: 'Write something here...',
      pinned: false,
    }

    setNotes([...notes, newNote])
  }

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const togglePin = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note,
      ),
    )
  }

  const clearAllNotes = () => {
    setNotes([])
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Header
          count={notes.length}
          onAddNote={addNote}
          onClearAll={clearAllNotes}
        />
        <NoteList
          notes={notes}
          onDelete={deleteNote}
          onTogglePin={togglePin}
        />
      </div>
    </main>
  )
}

export default App
