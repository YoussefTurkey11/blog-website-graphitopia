import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-20 text-center">
      <h1 className="mb-2 text-7xl font-extrabold text-indigo-600 dark:text-indigo-400">404</h1>
      <p className="mb-6 text-slate-500 dark:text-slate-400">This page doesn't exist.</p>
      <Link to="/" className="rounded-xl bg-indigo-600 px-6 py-2.5 font-semibold text-white hover:bg-indigo-700">
        Go Home
      </Link>
    </section>
  )
}
