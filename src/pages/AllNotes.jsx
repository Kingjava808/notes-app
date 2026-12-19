import NoteList from '../components/NoteList'
import NoteForm from '../components/NoteForm'

function AllNotes({ notes, onDelete, onTogglePin, onSubmit }) {
  return (
    <>
      <NoteForm onSubmit={onSubmit} />
      <div className="mt-6">
        <NoteList
          notes={notes}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
        />
      </div>
    </>
  )
}

export default AllNotes
