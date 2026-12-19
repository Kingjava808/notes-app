import { useEffect, useRef, useState } from 'react'
import useNotes from '../hooks/useNotes'
import api from '../api'
import NoteList from '../components/NoteList'
import NoteForm from '../components/NoteForm'

function AllNotes() {
  const {
    notes,
    setNotes,
    createNote,
    deleteNote,
    togglePin,
    setActionError,
  } = useNotes()
  const [query, setQuery] = useState('')
  const [searchResultIds, setSearchResultIds] = useState(null)
  const isInitialRender = useRef(true)

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false
      return
    }

    let cancelled = false
    const timeoutId = setTimeout(async () => {
      setActionError(null)

      try {
        const trimmedQuery = query.trim()
        const response =
          trimmedQuery === ''
            ? await api.get('/notes')
            : await api.get(
                '/notes?q=' + encodeURIComponent(trimmedQuery),
              )

        if (cancelled) {
          return
        }

        if (trimmedQuery === '') {
          setNotes(response.data)
          setSearchResultIds(null)
        } else {
          setSearchResultIds(
            response.data.map((note) => String(note.id)),
          )
        }
      } catch {
        if (!cancelled) {
          setActionError('Unable to search notes. Please try again.')
        }
      }
    }, 300)

    return () => {
      cancelled = true
      clearTimeout(timeoutId)
    }
  }, [query, setActionError, setNotes])

  const handleSubmit = async (formValues) => {
    await createNote(formValues)
  }

  const displayedNotes =
    searchResultIds === null
      ? notes
      : searchResultIds
          .map((id) =>
            notes.find((note) => String(note.id) === id),
          )
          .filter(Boolean)

  return (
    <>
      <NoteForm onSubmit={handleSubmit} />
      <div className="mt-6">
        <label
          htmlFor="note-search"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Search notes
        </label>
        <input
          id="note-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by title or body..."
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
      </div>
      <div className="mt-6">
        <NoteList
          notes={displayedNotes}
          onDelete={deleteNote}
          onTogglePin={togglePin}
        />
      </div>
    </>
  )
}

export default AllNotes
