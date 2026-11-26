import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

const API = 'https://jsonplaceholder.typicode.com'

export default function PostDetails() {
  // useParams بيقرا الـ :id من الـ URL  (مثال: /posts/5  =>  id = "5")
  const { id } = useParams()

  const [post, setPost] = useState(null)
  const [author, setAuthor] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // الـ effect بيعيد التشغيل كل ما الـ id يتغير
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function fetchPost() {
      setLoading(true)
      setError(null)
      try {
        const postRes = await fetch(`${API}/posts/${id}`, { signal })
        if (!postRes.ok) throw new Error(`Post #${id} not found`)
        const postData = await postRes.json()

        // بعد ما جبنا البوست، نجيب الكاتب والكومنتات مع بعض
        const [userRes, commentsRes] = await Promise.all([
          fetch(`${API}/users/${postData.userId}`, { signal }),
          fetch(`${API}/posts/${id}/comments`, { signal }),
        ])

        setPost(postData)
        setAuthor(await userRes.json())
        setComments(await commentsRes.json())
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!signal.aborted) setLoading(false)
      }
    }

    fetchPost()
    return () => controller.abort()
  }, [id])

  if (loading) return <Loader />

  if (error)
    return (
      <div className="space-y-6 text-center">
        <ErrorMessage message={error} />
        <Link to="/" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
          ← Back to posts
        </Link>
      </div>
    )

  const postId = Number(id)

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        to="/"
        className="mb-6 inline-block text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
      >
        ← Back to posts
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Post #{post.id}</span>
        <h1 className="mt-2 mb-4 text-3xl font-extrabold capitalize text-slate-900 dark:text-white">
          {post.title}
        </h1>

        {author && (
          <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-6 dark:border-slate-800">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-bold text-white">
              {author.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold">{author.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{author.email.toLowerCase()}</p>
            </div>
          </div>
        )}

        <p className="text-lg leading-relaxed text-slate-700 first-letter:uppercase dark:text-slate-300">
          {post.body}
        </p>
      </div>

      {/* التنقل بين البوستات بيغير الـ id وبالتالي الـ useEffect بيشتغل تاني */}
      <div className="mt-6 flex justify-between">
        {postId > 1 ? (
          <Link to={`/posts/${postId - 1}`} className="rounded-lg px-4 py-2 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-800">
            ← Previous
          </Link>
        ) : (
          <span />
        )}
        {postId < 100 && (
          <Link to={`/posts/${postId + 1}`} className="rounded-lg px-4 py-2 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-800">
            Next →
          </Link>
        )}
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          Comments ({comments.length})
        </h2>
        <ul className="space-y-4">
          {comments.map((c) => (
            <li
              key={c.id}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-semibold capitalize">{c.name}</p>
              <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">{c.email.toLowerCase()}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{c.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
