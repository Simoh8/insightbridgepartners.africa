import { useEffect } from 'react'

/** Set the browser tab title for the current page. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
    return () => {
      document.title = 'Insight Bridge Partners — Turning evidence into strategy. Strategy into results.'
    }
  }, [title])
}
