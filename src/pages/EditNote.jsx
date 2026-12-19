import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import NoteForm from '../components/NoteForm'
import useNotes from '../hooks/useNotes'

function EditNote() {
  const { notes, updateNote } = useNotes()
  const { id } = useParams()
  const navigate = useNavigate()
  const note = notes.find((item) => String(item.id) === id)
  const initialValues = useMemo(
    () =>
      note
        ? {
            title: note.title,
            body: note.body,
            pinned: note.pinned,
            category: note.category || 'personal',
          }
        : null,
    [note],
  )

  if (!note) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center text-slate-500">
        Note not found
      </p>
    )
  }

  const handleSubmit = (formValues) => {
    updateNote(note.id, formValues)
    navigate('/')
  }

  return (
    <section className="mx-auto max-w-3xl">
      <Link
        to="/"
        className="mb-6 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-700"
      >
        Back to notes
      </Link>
      <NoteForm initialValues={initialValues} onSubmit={handleSubmit} />
    </section>
  )
}

export default EditNote
