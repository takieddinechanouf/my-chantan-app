import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

/** Sets the browser-tab title and meta description for the current page (translated). */
export function usePageMeta(title: string, description: string) {
  const { t, i18n } = useTranslation()
  useEffect(() => {
    document.title = t(title) + ' | Neuro Solutions'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', t(description))
  }, [title, description, t, i18n.language])
}
