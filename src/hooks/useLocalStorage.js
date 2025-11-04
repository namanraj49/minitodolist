// useLocalStorage: persists a stateful value to localStorage
import { useEffect, useState } from 'react'

export default function useLocalStorage(key, initialValue) {
  // Read from localStorage lazily and safely
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch (e) {
      console.warn('Failed to read localStorage, using initial value', e)
      return initialValue
    }
  })

  // Sync to localStorage when value changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.warn('Failed to write localStorage', e)
    }
  }, [key, value])

  return [value, setValue]
}
