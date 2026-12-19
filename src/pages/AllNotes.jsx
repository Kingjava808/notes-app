import useNotes from '../hooks/useNotes'
import NoteList from '../components/NoteList'
import NoteForm from '../components/NoteForm'

function AllNotes() {
  const { notes, addNote, deleteNote, togglePin } = useNotes()

  const handleSubmit = (formValues) => {
    addNote({
      id: crypto.randomUUID(),
      ...formValues,
    })
  }

  return (
    <>
      <NoteForm onSubmit={handleSubmit} />
      <div className="mt-6">
        <NoteList
          notes={notes}
          onDelete={deleteNote}
          onTogglePin={togglePin}
        />
      </div>
    </>
  )
}

export default AllNotes
