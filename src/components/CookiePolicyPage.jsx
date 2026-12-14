import { useEffect, useState } from 'react'
import HeroNavigation from './HeroNavigation'
import HeroDialog from './HeroDialog'
import Footer from './Footer'
import { useCookieConsent } from '../hooks/useCookieConsent'
import './LegalPage.css'

export default function CookiePolicyPage() {
  const [dialogView, setDialogView] = useState(null)
  const { openCookieSettings } = useCookieConsent()

  useEffect(() => {
    const previous = document.title
    document.title = 'Cookie Policy — The Edge Events'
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

        <h1 className="legal-title">Cookie Policy</h1>
        <p className="legal-meta">
          Version 1.0 · Last Updated: December 2026 · The Edge Events
        </p>

        <div className="legal-sections">
          <section className="legal-section">
            <h2>1. What Cookies and Similar Technologies Are</h2>
            <p>
              Cookies are small text files stored on your browser or device when you visit a
              website. Similar technologies, such as browser local storage, allow a website
              to remember your preferences and maintain essential functionality across
              page views.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. How The Edge Events Uses Them</h2>
            <p>
              The Edge Events uses essential technologies to keep our website secure,
              protect our enquiry forms from automated spam, and remember your cookie
              consent choices. Optional categories (Analytics, Marketing, and Functional)
              remain disabled by default and are only activated if you explicitly grant
              permission.
            </p>
          </section>

          <section className="legal-section">
            <h2>3. Strictly Necessary Technologies</h2>
            <p>
              These technologies are required for core website operation, security, and
              saving your privacy preferences. They cannot be disabled through the
              preference panel:
            </p>
            <ul>
              <li>
                <strong>First-party consent storage</strong> (<code>edge_events_cookie_consent</code> in
                browser local storage and <code>edge_cookie_consent</code> first-party cookie):
                Stores your selected cookie preferences, consent version, and timestamp for
                up to 180 days so we do not repeatedly prompt you on every visit.
              </li>
              <li>
                <strong>Cloudflare Turnstile</strong> (<code>challenges.cloudflare.com</code>):
                Used exclusively for anti-spam and bot protection on our Contact, Plan an
                Event, Careers, and Newsletter forms. Turnstile is a website security
                mechanism and is not used for advertising or marketing tracking.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Analytics Technologies</h2>
            <p>
              Analytics technologies help us understand how visitors interact with our
              website so we can improve performance, navigation, and content. At present,
              The Edge Events does not load any third-party analytics scripts (such as
              Google Analytics, Hotjar, or Microsoft Clarity) on this website. If
              analytics tools are introduced in the future, they will remain blocked until
              you grant Analytics consent.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Functional Technologies</h2>
            <p>
              Functional technologies support optional website features and enhanced
              preferences that are not strictly necessary for core operation. Where
              optional functional embeds or features are added in the future, they will
              only load after you enable Functional consent.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Marketing Technologies</h2>
            <p>
              Marketing technologies are used only where applicable to measure campaigns or
              support advertising. The Edge Events does not currently run any third-party
              advertising pixels or marketing trackers (such as Meta Pixel, Google Ads, or
              LinkedIn Insight Tag) on this website.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Third-Party Technologies</h2>
            <p>
              In addition to Cloudflare Turnstile for form security, our website loads
              typography stylesheets from Google Fonts (<code>fonts.googleapis.com</code> and{' '}
              <code>fonts.gstatic.com</code>) to render our editorial typefaces. These
              requests deliver font files and do not set advertising cookies.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. How Visitors Can Manage Their Preferences</h2>
            <p>
              You can review or update your cookie preferences at any time by clicking
              the button below or using the <strong>Cookie Settings</strong> link in the
              website footer.
            </p>
            <div className="legal-actions">
              <button
                type="button"
                className="legal-btn"
                onClick={openCookieSettings}
              >
                MANAGE COOKIE PREFERENCES
              </button>
            </div>
          </section>

          <section className="legal-section">
            <h2>9. How Visitors Can Withdraw Consent</h2>
            <p>
              If you previously accepted optional categories and later disable them in
              Cookie Settings, future optional scripts are prevented from loading and any
              first-party optional cookies associated with those categories are cleared
              from your browser. Essential security and consent-preference storage remains
              active so the site continues to function properly.
            </p>
          </section>

          <section className="legal-section">
            <h2>10. Updates to This Cookie Policy</h2>
            <p>
              We may update this Cookie Policy if our website technologies or legal
              requirements change. When material changes occur or new cookie categories
              are introduced, we will update the consent version and request your
              preferences again. For broader information on how we handle enquiries, please
              read our{' '}
              <a href="/privacy-policy" className="legal-link">
                Privacy Policy
              </a>
              .
            </p>
          </section>

          <section className="legal-section">
            <h2>11. Contact Information</h2>
            <p>
              If you have any questions about this Cookie Policy or your privacy choices,
              please contact us at{' '}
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
