import { Link, useParams } from 'react-router-dom'
import useNotes from '../hooks/useNotes'

function NoteDetails() {
  const { notes, deleteNote, togglePin } = useNotes()
  const { id } = useParams()
  const note = notes.find((item) => String(item.id) === id)

  if (!note) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center text-slate-500">
        Note not found
      </p>
    )
  }

  return (
    <section className="mx-auto max-w-3xl">
      <Link
        to="/"
        className="mb-6 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-700"
      >
        Back to notes
      </Link>
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            {note.title}
          </h2>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              note.pinned
                ? 'bg-indigo-50 text-indigo-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {note.pinned ? 'Pinned' : 'Not pinned'}
          </span>
        </div>
        <p className="leading-8 text-slate-600">{note.body}</p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => togglePin(note.id)}
            className="rounded-lg border border-indigo-200 px-3 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            {note.pinned ? 'Unpin' : 'Pin'}
          </button>
          <button
            type="button"
            onClick={() => deleteNote(note.id)}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Delete
          </button>
        </div>
      </article>
    </section>
  )
}

export default NoteDetails
