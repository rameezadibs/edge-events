import { createContext, useCallback, useEffect, useState } from 'react'
import {
  DEFAULT_CONSENT,
  clearOptionalCookies,
  getStoredConsent,
  saveStoredConsent,
} from '../utils/cookieConsent'

export const CookieConsentContext = createContext(null)

export function CookieConsentProvider({ children }) {
  const [consent, setConsent] = useState(() => getStoredConsent() || DEFAULT_CONSENT)
  const [showBanner, setShowBanner] = useState(() => getStoredConsent() === null)
  const [showPreferences, setShowPreferences] = useState(false)

  const applyConsentUpdate = useCallback(
    (nextPrefs) => {
      const previous = getStoredConsent() || consent
      const saved = saveStoredConsent(nextPrefs)
      clearOptionalCookies(previous, saved)
      setConsent(saved)
      setShowBanner(false)
      setShowPreferences(false)

      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('edge:cookie-consent-updated', { detail: saved })
        )
      }
      return saved
    },
    [consent]
  )

  const acceptAll = useCallback(() => {
    return applyConsentUpdate({
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    })
  }, [applyConsentUpdate])

  const rejectNonEssential = useCallback(() => {
    return applyConsentUpdate({
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    })
  }, [applyConsentUpdate])

  const updateConsent = useCallback(
    (preferences) => {
      return applyConsentUpdate({
        necessary: true,
        analytics: Boolean(preferences.analytics),
        marketing: Boolean(preferences.marketing),
        functional: Boolean(preferences.functional),
      })
    },
    [applyConsentUpdate]
  )

  const openCookieSettings = useCallback(() => {
    setShowPreferences(true)
  }, [])

  const closePreferences = useCallback(() => {
    setShowPreferences(false)
  }, [])

  const hasConsent = useCallback(
    (category) => {
      if (category === 'necessary') return true
      return Boolean(consent[category])
    },
    [consent]
  )

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === 'edge_events_cookie_consent') {
        const updated = getStoredConsent()
        if (updated) {
          setConsent(updated)
          setShowBanner(false)
        } else {
          setConsent(DEFAULT_CONSENT)
          setShowBanner(true)
        }
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        showBanner,
        showPreferences,
        hasConsent,
        acceptAll,
        rejectNonEssential,
        updateConsent,
        openCookieSettings,
        closePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  )
}
