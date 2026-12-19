import useNotes from '../hooks/useNotes'

function Header({ onAddNote, onClearAll }) {
  const { notes } = useNotes()
  const pinnedCount = notes.filter((note) => note.pinned).length

  return (
    <header className="mb-8 rounded-2xl border border-slate-200 bg-white px-6 py-6 shadow-sm sm:flex sm:items-end sm:justify-between sm:px-8">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">
          My workspace
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Notes App
        </h1>
      </div>
      <div className="mt-4 flex items-center gap-4 sm:mt-0">
        <p className="text-sm font-medium text-slate-500">
          Notes ({notes.length})
        </p>
        <p className="text-sm font-medium text-slate-500">
          Pinned ({pinnedCount})
        </p>
        <button
          type="button"
          onClick={onAddNote}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Add Note
        </button>
        {notes.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Clear All
          </button>
        )}
      </div>
    </header>
  )
}

export default Header
