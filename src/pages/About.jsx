import { useTheme } from '../hooks/useTheme'

export default function About() {
  const { theme } = useTheme()

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="mb-4 text-3xl font-extrabold text-slate-900 dark:text-white">About this blog</h1>
      <p className="mb-6 text-slate-600 dark:text-slate-400">
        A simple blog built to practice core React concepts:
      </p>
      <ul className="list-inside list-disc space-y-2 text-slate-700 dark:text-slate-300">
        <li>React Router (routes, Link, NavLink, useParams)</li>
        <li>Data fetching with useEffect from JSONPlaceholder</li>
        <li>Context API + a custom hook (useTheme) for dark / light mode</li>
        <li>Styling with Tailwind CSS</li>
      </ul>
      <p className="mt-6 text-sm text-slate-500">
        Current theme: <strong className="text-indigo-600 dark:text-indigo-400">{theme}</strong>
      </p>
    </section>
  )
}
