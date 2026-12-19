import NoteList from '../components/NoteList'

function PinnedNotes({ notes, onDelete, onTogglePin }) {
  const pinnedNotes = notes.filter((note) => note.pinned)

  return (
    <NoteList
      notes={pinnedNotes}
      onDelete={onDelete}
      onTogglePin={onTogglePin}
    />
  )
}

export default PinnedNotes
