import { useEffect, useState } from 'react'
import { fetchRepositories } from '../services/api.js'

export function useRepositories() {
  const [state, setState] = useState({ status: 'loading', repos: [], error: '' })
  useEffect(() => {
    const controller = new AbortController()
    fetchRepositories(controller.signal)
      .then(repos => setState({ status: 'success', repos, error: '' }))
      .catch(error => { if (error.name !== 'AbortError') setState({ status: 'error', repos: [], error: error.message }) })
    return () => controller.abort()
  }, [])
  return state
}
