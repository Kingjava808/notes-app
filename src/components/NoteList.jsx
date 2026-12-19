import NoteCard from './NoteCard.jsx'

function NoteList({ notes, onDelete, onTogglePin }) {
  if (notes.length === 0) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center text-slate-500">
        No notes yet
      </p>
    )
  }

  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          id={note.id}
          title={note.title}
          body={note.body}
          pinned={note.pinned}
          onDelete={() => onDelete(note.id)}
          onTogglePin={() => onTogglePin(note.id)}
        />
      ))}
    </section>
  )
}

export default NoteList
