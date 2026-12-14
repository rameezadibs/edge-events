import { useCookieConsent } from '../../hooks/useCookieConsent'
import './CookieConsent.css'

export default function ConsentGate({ category = 'functional', children }) {
  const { hasConsent, openCookieSettings } = useCookieConsent()

  if (hasConsent(category)) {
    return children
  }

  return (
    <div className="edge-consent-gate" role="region" aria-label="Consent required">
      <p className="edge-consent-gate-text">
        Content unavailable until preferences are enabled.
      </p>
      <button
        type="button"
        className="edge-consent-gate-btn"
        onClick={openCookieSettings}
      >
        MANAGE COOKIE PREFERENCES →
      </button>
    </div>
  )
}
