import { useEffect, useRef, useState } from 'react'
import { useCookieConsent } from '../../hooks/useCookieConsent'
import './CookieConsent.css'

const CATEGORIES = [
  {
    key: 'necessary',
    name: 'STRICTLY NECESSARY',
    description:
      'Required for core website functionality, security, form protection and essential preferences.',
    locked: true,
  },
  {
    key: 'analytics',
    name: 'ANALYTICS',
    description:
      'Helps us understand how visitors interact with the website so we can improve performance, navigation and content.',
    locked: false,
  },
  {
    key: 'marketing',
    name: 'MARKETING',
    description:
      'Used only where applicable to measure campaigns or support advertising and marketing technologies.',
    locked: false,
  },
  {
    key: 'functional',
    name: 'FUNCTIONAL',
    description:
      'Supports optional website features and preferences that are not strictly necessary for the website to operate.',
    locked: false,
  },
]

export default function CookiePreferences() {
  const {
    consent,
    showPreferences,
    acceptAll,
    rejectNonEssential,
    updateConsent,
    closePreferences,
  } = useCookieConsent()

  const dialogRef = useRef(null)
  const [draft, setDraft] = useState({
    analytics: false,
    marketing: false,
    functional: false,
  })

  useEffect(() => {
    if (showPreferences) {
      setDraft({
        analytics: Boolean(consent.analytics),
        marketing: Boolean(consent.marketing),
        functional: Boolean(consent.functional),
      })
    }
  }, [showPreferences, consent])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (showPreferences) {
      const previousActive = document.activeElement
      if (!dialog.open) {
        dialog.showModal()
      }
      return () => {
        if (dialog.open) {
          dialog.close()
        }
        previousActive?.focus?.({ preventScroll: true })
      }
    }
  }, [showPreferences])

  if (!showPreferences) return null

  const toggleCategory = (key) => {
    setDraft((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <dialog
      ref={dialogRef}
      className="edge-cookie-dialog"
      aria-labelledby="cookie-preferences-title"
      onCancel={(e) => {
        e.preventDefault()
        closePreferences()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          closePreferences()
        }
      }}
    >
      <div className="edge-cookie-dialog-header">
        <div>
          <span className="edge-cookie-dialog-kicker">PRIVACY PREFERENCES</span>
          <h2 id="cookie-preferences-title" className="edge-cookie-dialog-title">
            Manage Cookie Preferences
          </h2>
        </div>
        <button
          type="button"
          className="edge-cookie-dialog-close"
          onClick={closePreferences}
          aria-label="Close cookie preferences"
        >
          ×
        </button>
      </div>

      <div className="edge-cookie-dialog-body">
        <p className="edge-cookie-dialog-intro">
          Choose which optional cookie categories you wish to allow. Strictly necessary
          technologies remain active to support core site operation and anti-spam form
          security. Read our{' '}
          <a href="/cookie-policy" className="edge-cookie-policy-link">
            Cookie Policy
          </a>{' '}
          for full details.
        </p>

        {CATEGORIES.map((category) => {
          const isChecked = category.locked ? true : Boolean(draft[category.key])
          return (
            <div className="edge-cookie-category" key={category.key}>
              <div className="edge-cookie-category-head">
                <h3 className="edge-cookie-category-name">{category.name}</h3>

                {category.locked ? (
                  <span className="edge-cookie-always-active">ALWAYS ACTIVE</span>
                ) : (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isChecked}
                    aria-label={`${category.name} cookies`}
                    className="edge-cookie-toggle"
                    onClick={() => toggleCategory(category.key)}
                  >
                    <span className="edge-cookie-toggle-state">
                      {isChecked ? 'ON' : 'OFF'}
                    </span>
                    <span className="edge-cookie-toggle-track" aria-hidden="true">
                      <span className="edge-cookie-toggle-thumb" />
                    </span>
                  </button>
                )}
              </div>
              <p className="edge-cookie-category-desc">{category.description}</p>
            </div>
          )
        })}
      </div>

      <div className="edge-cookie-dialog-footer">
        <button
          type="button"
          className="edge-cookie-btn edge-cookie-btn-secondary"
          onClick={rejectNonEssential}
        >
          REJECT NON-ESSENTIAL
        </button>

        <div className="edge-cookie-dialog-footer-actions">
          <button
            type="button"
            className="edge-cookie-btn edge-cookie-btn-subtle"
            onClick={() => updateConsent(draft)}
          >
            SAVE PREFERENCES
          </button>
          <button
            type="button"
            className="edge-cookie-btn edge-cookie-btn-primary"
            onClick={acceptAll}
          >
            ACCEPT ALL
          </button>
        </div>
      </div>
    </dialog>
  )
}
