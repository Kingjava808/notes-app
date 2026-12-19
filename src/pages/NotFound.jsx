import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">Page not found</h2>
      <p className="mt-3 text-slate-600">
        The page you requested does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Back to All Notes
      </Link>
    </section>
  )
}

export default NotFound
