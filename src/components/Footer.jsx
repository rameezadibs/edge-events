import { motion } from 'framer-motion'
import { useCookieConsent } from '../hooks/useCookieConsent'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { openCookieSettings } = useCookieConsent()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="edge-footer" id="contact">
      {/* Background Ambient Glow */}
      <div className="footer-glow" aria-hidden="true" />
      
      <div className="footer-container">
        {/* TOP BRANDING & CALL TO ACTION */}
        <div className="footer-top-row">
          <div className="footer-brand-col">
            <h2 className="footer-statement">
              Beyond the Brief. <br />
              <span className="statement-italic">Beyond the Ordinary.</span>
            </h2>
          </div>

          <div className="footer-cta-col">
            <p className="cta-description">
              At Edge Events, we bring fresh ideas, creative thinking, and over a decade of event expertise to deliver exceptional experiences across Dubai, Abu Dhabi, and the UAE.
            </p>
            <a
              id="footer-initiate-commission-btn"
              href="mailto:wow@theedgeevents.co?subject=Event%20Inquiry%20%E2%80%94%20The%20Edge%20Events"
              aria-label="Start an event inquiry with The Edge Events"
              title="Send an inquiry to start planning your event"
              className="footer-primary-btn"
            >
              <span>START PLANNING</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* MIDDLE NAVIGATION & INFO GRID */}
        <div className="footer-grid">


          {/* Global Locations Column */}
          <div className="footer-nav-col">
            <span className="grid-heading">LOCATION</span>
            <ul className="footer-info-list">
              <li>
                <strong>DUBAI</strong>
                <span>Dubai, UAE</span>
              </li>
            </ul>
          </div>

          {/* Inquiries & Connect Column */}
          <div className="footer-nav-col">
            <span className="grid-heading">INQUIRIES</span>
            <ul className="footer-info-list">
              <li>
                <span className="info-label">General Enquiries</span>
                <a href="mailto:wow@theedgeevents.co">wow@theedgeevents.co</a>
              </li>
              <li>
                <span className="info-label">Private Desk</span>
                <a href="tel:+971505035848">+971 5050 35848</a>
              </li>
            </ul>
          </div>

          {/* Socials & Dispatch Column */}
          <div className="footer-nav-col">
            <span className="grid-heading">CONNECT</span>
            <ul className="footer-links-list">
              <li>
                <a href="https://www.instagram.com/the.edge.events/" target="_blank" rel="noopener noreferrer">
                  Instagram ↗
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/theedgeevents/home/" target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT & LEGAL BAR */}
        <div className="footer-bottom-bar">
          <div className="copyright-info">
            <span>© {currentYear} THE EDGE EVENTS. ALL RIGHTS RESERVED.</span>
            <span className="bar-sep">|</span>
            <span className="discretion-tag">CONFIDENTIALITY &amp; DISCRETION GUARANTEED</span>
            <span className="bar-sep">|</span>
            <a href="/privacy-policy" className="footer-legal-link">
              PRIVACY POLICY
            </a>
            <span className="bar-sep">|</span>
            <a href="/cookie-policy" className="footer-legal-link">
              COOKIE POLICY
            </a>
            <span className="bar-sep">|</span>
            <button
              type="button"
              className="footer-legal-link footer-legal-btn"
              onClick={openCookieSettings}
            >
              COOKIE SETTINGS
            </button>
          </div>

          <button type="button" className="back-to-top-btn" onClick={scrollToTop}>
            <span>BACK TO TOP</span>
            <span className="top-arrow" aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
