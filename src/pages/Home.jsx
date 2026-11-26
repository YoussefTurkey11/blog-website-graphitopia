import { useEffect, useState } from 'react'
import PostCard from '../components/PostCard'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

const PAGE_SIZE = 9

export default function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [visible, setVisible] = useState(PAGE_SIZE)

  // Fetching باستخدام useEffect: بيشتغل مرة واحدة أول ما الصفحة تفتح ([])
  useEffect(() => {
    const controller = new AbortController()

    async function fetchPosts() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error('Failed to fetch posts')
        const data = await res.json()
        setPosts(data)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchPosts()

    // cleanup: نلغي الطلب لو الـ component اتشال قبل ما الرد يوصل
    return () => controller.abort()
  }, [])

  const filtered = posts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <section>
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-extrabold text-slate-900 dark:text-white">Latest Posts</h1>
        <p className="text-slate-500 dark:text-slate-400">
          Data fetched from JSONPlaceholder using <code>useEffect</code>
        </p>
      </div>

      <input
        type="text"
        placeholder="Search posts by title..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setVisible(PAGE_SIZE)
        }}
        className="mb-8 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-900"
      />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <p className="text-center text-slate-500">No posts found.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.slice(0, visible).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {visible < filtered.length && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="rounded-xl bg-indigo-600 px-6 py-2.5 font-semibold text-white transition hover:bg-indigo-700"
              >
                Load more
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
