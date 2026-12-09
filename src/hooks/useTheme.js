import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext.jsx'

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme precisa de ThemeProvider')
  return context
}
