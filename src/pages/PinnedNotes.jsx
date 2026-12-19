import useNotes from '../hooks/useNotes'
import NoteList from '../components/NoteList'

function PinnedNotes() {
  const { notes, deleteNote, togglePin } = useNotes()
  const pinnedNotes = notes.filter((note) => note.pinned)

  return (
    <NoteList
      notes={pinnedNotes}
      onDelete={deleteNote}
      onTogglePin={togglePin}
    />
  )
}

export default PinnedNotes
