import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext'


// الثيم المبدئي: المحفوظ في localStorage، ولو مفيش ناخد إعداد الجهاز
function getInitialTheme() {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// 2) الـ Provider اللي بيلف التطبيق كله ويوفر الثيم لكل الـ components
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  // كل ما الثيم يتغير: نحدّث class الـ <html> ونحفظه
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
