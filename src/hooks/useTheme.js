import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

// 3) Custom Hook: بدل ما نكتب useContext(ThemeContext) في كل مكان
export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme لازم يتستخدم جوه <ThemeProvider>')
  }

  return context // { theme, toggleTheme }
}
