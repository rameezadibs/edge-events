import { useCookieConsent } from '../../hooks/useCookieConsent'
import './CookieConsent.css'

export default function CookieBanner() {
  const {
    showBanner,
    acceptAll,
    rejectNonEssential,
    openCookieSettings,
  } = useCookieConsent()

  if (!showBanner) return null

  return (
    <aside
      className="edge-cookie-banner"
      role="region"
      aria-label="Cookie consent"
    >
      <div className="edge-cookie-banner-inner">
        <div className="edge-cookie-copy">
          <h2 className="edge-cookie-heading">Your privacy matters.</h2>
          <p className="edge-cookie-text">
            We use essential cookies to keep our website working properly. With your
            permission, we may also use optional cookies to understand how visitors
            use our website and improve their experience.
          </p>
          <a
            href="/cookie-policy"
            className="edge-cookie-policy-link edge-cookie-desktop-policy"
          >
            COOKIE POLICY
          </a>
        </div>

        <div className="edge-cookie-actions">
          <button
            type="button"
            className="edge-cookie-btn edge-cookie-btn-primary"
            onClick={acceptAll}
          >
            ACCEPT ALL
          </button>
          <button
            type="button"
            className="edge-cookie-btn edge-cookie-btn-secondary"
            onClick={rejectNonEssential}
          >
            REJECT NON-ESSENTIAL
          </button>
          <button
            type="button"
            className="edge-cookie-btn edge-cookie-btn-subtle"
            onClick={openCookieSettings}
          >
            MANAGE PREFERENCES
          </button>
          <a
            href="/cookie-policy"
            className="edge-cookie-policy-link edge-cookie-mobile-policy"
          >
            COOKIE POLICY
          </a>
        </div>
      </div>
    </aside>
  )
}
