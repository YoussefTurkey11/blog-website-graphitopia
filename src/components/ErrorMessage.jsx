export default function ErrorMessage({ message }) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-red-300 bg-red-50 p-4 text-center text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
      {message}
    </div>
  )
}
