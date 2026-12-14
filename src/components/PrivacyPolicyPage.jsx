import { useEffect, useState } from 'react'
import HeroNavigation from './HeroNavigation'
import HeroDialog from './HeroDialog'
import Footer from './Footer'
import { useCookieConsent } from '../hooks/useCookieConsent'
import './LegalPage.css'

export default function PrivacyPolicyPage() {
  const [dialogView, setDialogView] = useState(null)
  const { openCookieSettings } = useCookieConsent()

  useEffect(() => {
    const previous = document.title
    document.title = 'Privacy Policy — The Edge Events'
    window.scrollTo(0, 0)
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <div className="legal-page">
      <HeroNavigation activeItem="" onNavigate={setDialogView} />

      <main className="legal-container">
        <div className="legal-kicker-row">
          <span className="legal-kicker">LEGAL &amp; PRIVACY</span>
          <span className="legal-kicker-line" aria-hidden="true" />
        </div>

        <h1 className="legal-title">Privacy Policy</h1>
        <p className="legal-meta">
          Last Updated: December 2026 · The Edge Events · Dubai, UAE
        </p>

        <div className="legal-sections">
          <section className="legal-section">
            <h2>1. Overview</h2>
            <p>
              The Edge Events respects your privacy and handles all client, partner, and
              visitor enquiries with strict confidentiality and discretion. This Privacy
              Policy explains what information we collect when you interact with our
              website and how we protect it.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Information You Provide</h2>
            <p>
              When you submit an enquiry through our Contact, Plan an Event, Careers, or
              Newsletter forms, we collect only the details you voluntarily provide—such
              as your name, email address, phone number, organization, event brief, or
              career application materials—so our team can respond to your request.
            </p>
          </section>

          <section className="legal-section">
            <h2>3. Security &amp; Anti-Spam Protection</h2>
            <p>
              Our forms are protected by Cloudflare Turnstile and server-side validation
              to prevent automated abuse and keep your submissions secure.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Cookies &amp; Consent Preferences</h2>
            <p>
              We use essential storage to remember your cookie consent preferences and
              keep our website operating securely. Optional analytics, marketing, or
              functional technologies are never loaded without your explicit permission.
              For full details, please review our{' '}
              <a href="/cookie-policy" className="legal-link">
                Cookie Policy
              </a>
              .
            </p>
            <div className="legal-actions">
              <button
                type="button"
                className="legal-btn"
                onClick={openCookieSettings}
              >
                COOKIE SETTINGS
              </button>
            </div>
          </section>

          <section className="legal-section">
            <h2>5. Contact Us</h2>
            <p>
              For any privacy-related questions or requests regarding your information,
              please reach out to us at{' '}
              <a href="mailto:wow@theedgeevents.co" className="legal-link">
                wow@theedgeevents.co
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <HeroDialog
        view={dialogView}
        onClose={() => setDialogView(null)}
        onNavigate={setDialogView}
      />
    </div>
  )
}
