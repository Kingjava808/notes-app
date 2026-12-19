import { createContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

// eslint-disable-next-line react-refresh/only-export-components
export const NotesContext = createContext()

export function NotesProvider({ children }) {
  const [notes, setNotes, hasStoredValue] = useLocalStorage('notes', [])

  const addNote = (note) => {
    setNotes([...notes, note])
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

  const value = {
    notes,
    setNotes,
    hasStoredValue,
    addNote,
    deleteNote,
    togglePin,
    updateNote,
    clearAllNotes,
  }

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  )
}
