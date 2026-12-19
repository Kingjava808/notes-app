import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './components/Navbar'
import AllNotes from './pages/AllNotes'
import PinnedNotes from './pages/PinnedNotes'
import NoteDetails from './pages/NoteDetails'
import EditNote from './pages/EditNote'
import NotFound from './pages/NotFound'
import useNotes from './hooks/useNotes'
import useFetch from './hooks/useFetch'

function App() {
  const {
    setNotes,
    hasStoredValue,
    addNote: addNoteToContext,
    clearAllNotes,
  } = useNotes()
  const {
    data: starterNotes,
    loading: fetchLoading,
    error: fetchError,
    refetch,
  } = useFetch('/notes.json')
  const loading =
    !hasStoredValue && (fetchLoading || (!starterNotes && !fetchError))
  const error = fetchError

  useEffect(() => {
    if (hasStoredValue) {
      return
    }

    refetch().then((data) => {
      if (data) {
        setNotes(data)
      }
    })
  }, [hasStoredValue, refetch, setNotes])

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: 'New Note',
      body: 'Write something here...',
      pinned: false,
    }

    addNoteToContext(newNote)
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Header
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
                <AllNotes />
              }
            />
            <Route
              path="/pinned"
              element={
                <PinnedNotes />
              }
            />
            <Route
              path="/note/:id"
              element={
                <NoteDetails />
              }
            />
            <Route
              path="/note/:id/edit"
              element={
                <EditNote />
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
