import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './components/Navbar'
import AllNotes from './pages/AllNotes'
import PinnedNotes from './pages/PinnedNotes'
import NoteDetails from './pages/NoteDetails'
import EditNote from './pages/EditNote'
import NotFound from './pages/NotFound'

const NOTES_STORAGE_KEY = 'notes'

function App() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(NOTES_STORAGE_KEY)

      if (savedNotes !== null) {
        const parsedNotes = JSON.parse(savedNotes)

        if (!Array.isArray(parsedNotes)) {
          throw new Error('Saved notes are not an array')
        }

        setNotes(parsedNotes)
        setLoading(false)
        return
      }
    } catch (storageError) {
      console.error('Unable to restore saved notes:', storageError)
    }

    fetch('/notes.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to fetch notes: ${response.status}`)
        }

        return response.json()
      })
      .then((data) => setNotes(data))
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (loading || error) {
      return
    }

    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes))
    } catch (storageError) {
      console.error('Unable to save notes:', storageError)
    }
  }, [notes, loading, error])

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: 'New Note',
      body: 'Write something here...',
      pinned: false,
    }

    setNotes([...notes, newNote])
  }

  const addSubmittedNote = (formValues) => {
    const newNote = {
      id: crypto.randomUUID(),
      ...formValues,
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

  const updateNote = (id, formValues) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, ...formValues } : note,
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
        <Navbar />
        {loading ? (
          <p className="text-center text-slate-500">Loading notes...</p>
        ) : error ? (
          <p className="rounded-xl border border-red-200 bg-white px-6 py-10 text-center text-red-600">
            Unable to load notes. Please try again.
          </p>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <AllNotes
                  notes={notes}
                  onDelete={deleteNote}
                  onTogglePin={togglePin}
                  onSubmit={addSubmittedNote}
                />
              }
            />
            <Route
              path="/pinned"
              element={
                <PinnedNotes
                  notes={notes}
                  onDelete={deleteNote}
                  onTogglePin={togglePin}
                />
              }
            />
            <Route
              path="/note/:id"
              element={
                <NoteDetails
                  notes={notes}
                  onDelete={deleteNote}
                  onTogglePin={togglePin}
                />
              }
            />
            <Route
              path="/note/:id/edit"
              element={
                <EditNote
                  notes={notes}
                  onUpdate={updateNote}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </div>
    </main>
  )
}

export default App
