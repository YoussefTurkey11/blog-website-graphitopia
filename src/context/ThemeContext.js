import { createContext } from 'react'

// 1) إنشاء الـ Context (في ملف لوحده عشان Fast Refresh يشتغل صح)
export const ThemeContext = createContext(null)
