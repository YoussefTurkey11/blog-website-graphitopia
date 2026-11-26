import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <span className="mb-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
        Post #{post.id}
      </span>
      <h2 className="mb-2 line-clamp-2 text-lg font-bold capitalize text-slate-900 dark:text-white">
        {post.title}
      </h2>
      <p className="mb-4 line-clamp-3 flex-1 text-sm text-slate-600 dark:text-slate-400">
        {post.body}
      </p>
      {/* اللينك بيبعت الـ id في الـ URL وصفحة التفاصيل بتقراه بـ useParams */}
      <Link
        to={`/posts/${post.id}`}
        className="self-start text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
      >
        Read more →
      </Link>
    </article>
  )
}
