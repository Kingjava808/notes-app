import { useEffect, useRef, useState } from 'react'

function readStoredValue(key, initialValue) {
  try {
    const savedValue = localStorage.getItem(key)

    if (savedValue === null) {
      return { value: initialValue, hasStoredValue: false }
    }

    const parsedValue = JSON.parse(savedValue)
    const isInvalidArray =
      Array.isArray(initialValue) && !Array.isArray(parsedValue)

    if (isInvalidArray) {
      throw new Error('Saved value does not match the initial value type')
    }

    return { value: parsedValue, hasStoredValue: true }
  } catch (error) {
    console.error(`Unable to read "${key}" from localStorage:`, error)
    return { value: initialValue, hasStoredValue: false }
  }
}

function useLocalStorage(key, initialValue) {
  const [storedData] = useState(() => readStoredValue(key, initialValue))
  const [value, setValue] = useState(storedData.value)
  const isInitialRender = useRef(true)

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false
      return
    }

    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Unable to save "${key}" to localStorage:`, error)
    }
  }, [key, value])

  return [value, setValue, storedData.hasStoredValue]
}

export default useLocalStorage
