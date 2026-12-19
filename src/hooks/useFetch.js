import { useCallback, useRef, useState } from 'react'

function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const requestRef = useRef(null)

  const refetch = useCallback(() => {
    if (requestRef.current) {
      return requestRef.current
    }

    const request = (async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(url)

        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`)
        }

        const result = await response.json()
        setData(result)
        return result
      } catch (fetchError) {
        setError(fetchError)
        return null
      } finally {
        setLoading(false)
        requestRef.current = null
      }
    })()

    requestRef.current = request
    return request
  }, [url])

  return { data, loading, error, refetch }
}

export default useFetch
