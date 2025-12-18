import { useState, useEffect } from 'react'

/**
 * Custom hook for debouncing a value
 * @param value - The value to debounce
 * @param delay - The delay in milliseconds (default: 500ms)
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

/**
 * Custom hook for debouncing a value with a callback
 * @param value - The value to debounce
 * @param callback - The callback function to call with the debounced value
 * @param delay - The delay in milliseconds (default: 500ms)
 */
export function useDebouncedCallback<T>(
  value: T,
  callback: (debouncedValue: T) => void,
  delay: number = 500
): void {
  useEffect(() => {
    const timer = setTimeout(() => {
      callback(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, callback, delay])
}
