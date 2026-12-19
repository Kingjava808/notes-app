import { useCallback, useEffect, useRef, useState } from 'react'
import api from '../api'

function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const requestRef = useRef(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  const refetch = useCallback(() => {
    if (requestRef.current) {
      return requestRef.current
    }

    const request = (async () => {
      if (mountedRef.current) {
        setLoading(true)
        setError(null)
      }

      try {
        const response = await api.get(url)
        const result = response.data
        if (mountedRef.current) {
          setData(result)
        }
        return result
      } catch (fetchError) {
        if (mountedRef.current) {
          setError(fetchError)
        }
        return null
      } finally {
        if (mountedRef.current) {
          setLoading(false)
        }
        requestRef.current = null
      }
    })()

    requestRef.current = request
    return request
  }, [url])

  return { data, loading, error, refetch }
}

export default useFetch
