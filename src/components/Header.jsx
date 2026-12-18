function Header({ count }) {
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
      <p className="mt-4 text-sm font-medium text-slate-500 sm:mt-0">
        {count} notes
      </p>
    </header>
  )
}

export default Header
