import { createContext, useState } from 'react'
import api from '../api'
import useLocalStorage from '../hooks/useLocalStorage'

// eslint-disable-next-line react-refresh/only-export-components
export const NotesContext = createContext()

export function NotesProvider({ children }) {
  const [notes, setNotes, hasStoredValue] = useLocalStorage('notes', [])
  const [actionError, setActionError] = useState(null)

  const clearActionError = () => setActionError(null)

  const createNote = async (note) => {
    clearActionError()

    try {
      const response = await api.post('/notes', note)
      setNotes((currentNotes) => [...currentNotes, response.data])
    } catch (error) {
      setActionError('Unable to create note. Please try again.')
      throw error
    }
  }

  const deleteNote = async (id) => {
    const note = notes.find((item) => String(item.id) === String(id))

    if (!note) {
      return
    }

    clearActionError()

    try {
      await api.delete(`/notes/${note.id}`)
      setNotes((currentNotes) =>
        currentNotes.filter(
          (item) => String(item.id) !== String(id),
        ),
      )
    } catch {
      setActionError('Unable to delete note. Please try again.')
    }
  }

  const togglePin = async (id) => {
    const note = notes.find((item) => String(item.id) === String(id))

    if (!note) {
      return
    }

    clearActionError()

    try {
      const response = await api.patch(`/notes/${note.id}`, {
        pinned: !note.pinned,
      })

      setNotes((currentNotes) =>
        currentNotes.map((item) =>
          String(item.id) === String(id) ? response.data : item,
        ),
      )
    } catch {
      setActionError('Unable to update note pin status. Please try again.')
    }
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
    actionError,
    clearActionError,
    setActionError,
    createNote,
    deleteNote,
    togglePin,
    updateNote,
    clearAllNotes,
  }

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  )
}
