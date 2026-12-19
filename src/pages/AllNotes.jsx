import NoteList from '../components/NoteList'

function AllNotes({ notes, onDelete, onTogglePin }) {
  return (
    <NoteList
      notes={notes}
      onDelete={onDelete}
      onTogglePin={onTogglePin}
    />
  )
}

export default AllNotes
