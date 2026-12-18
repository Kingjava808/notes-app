function NoteCard({ title, body, pinned }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        {pinned && (
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Pinned
          </span>
        )}
      </div>
      <p className="leading-7 text-slate-600">{body}</p>
    </article>
  )
}

export default NoteCard
