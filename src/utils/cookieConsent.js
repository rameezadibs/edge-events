export const CONSENT_STORAGE_KEY = 'edge_events_cookie_consent'
export const CONSENT_COOKIE_NAME = 'edge_cookie_consent'
export const CONSENT_VERSION = '1.0'
export const CONSENT_MAX_AGE_DAYS = 180

export const DEFAULT_CONSENT = {
  necessary: true,
  analytics: false,
  marketing: false,
  functional: false,
  version: CONSENT_VERSION,
  timestamp: null,
}

const OPTIONAL_COOKIE_PREFIXES = {
  analytics: ['_ga', '_gid', '_gat', '_clck', '_clsk', '_hj'],
  marketing: ['_fbp', '_fbc', '_gcl_au', 'li_sugr', 'bcookie'],
  functional: ['edge_pref_'],
}

function isConsentExpired(timestamp) {
  if (!timestamp) return true
  const savedTime = new Date(timestamp).getTime()
  if (Number.isNaN(savedTime)) return true
  const maxAgeMs = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60 * 1000
  return Date.now() - savedTime > maxAgeMs
}

function readCookie(name) {
  if (typeof document === 'undefined') return null
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`))
  if (!match) return null
  try {
    return decodeURIComponent(match.split('=').slice(1).join('='))
  } catch {
    return null
  }
}

function writeCookie(name, value, days) {
  if (typeof document === 'undefined') return
  const maxAge = days * 24 * 60 * 60
  const isSecure = typeof window !== 'undefined' && window.location.protocol === 'https:'
  const secureFlag = isSecure ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax${secureFlag}`
}

function deleteCookie(name) {
  if (typeof document === 'undefined') return
  const hostname = typeof window !== 'undefined' ? window.location.hostname : ''
  document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`
  if (hostname && hostname.includes('.')) {
    document.cookie = `${name}=; path=/; domain=.${hostname}; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`
  }
}

export function getStoredConsent() {
  if (typeof window === 'undefined') return null

  let raw = null
  try {
    raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
  } catch {
    raw = null
  }

  if (!raw) {
    raw = readCookie(CONSENT_COOKIE_NAME)
  }

  if (!raw) return null

  try {
    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      parsed.version !== CONSENT_VERSION ||
      isConsentExpired(parsed.timestamp)
    ) {
      return null
    }

    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      functional: Boolean(parsed.functional),
      version: parsed.version,
      timestamp: parsed.timestamp,
    }
  } catch {
    return null
  }
}

export function saveStoredConsent(preferences) {
  const payload = {
    necessary: true,
    analytics: Boolean(preferences?.analytics),
    marketing: Boolean(preferences?.marketing),
    functional: Boolean(preferences?.functional),
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
  }

  const serialized = JSON.stringify(payload)

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized)
  } catch {
    // Fallback to cookie-only if localStorage is restricted
  }

  writeCookie(CONSENT_COOKIE_NAME, serialized, CONSENT_MAX_AGE_DAYS)
  return payload
}

export function clearOptionalCookies(previousConsent, nextConsent) {
  if (typeof document === 'undefined') return
  const categories = ['analytics', 'marketing', 'functional']
  const allCookies = document.cookie
    .split('; ')
    .map((c) => c.split('=')[0])
    .filter(Boolean)

  for (const category of categories) {
    const wasEnabled = Boolean(previousConsent?.[category])
    const isNowDisabled = !nextConsent?.[category]
    if (wasEnabled && isNowDisabled) {
      const prefixes = OPTIONAL_COOKIE_PREFIXES[category] || []
      for (const cookieName of allCookies) {
        if (prefixes.some((prefix) => cookieName.startsWith(prefix))) {
          deleteCookie(cookieName)
        }
      }
    }
  }
}

export function hasConsent(category) {
  if (category === 'necessary') return true
  const stored = getStoredConsent()
  if (!stored) return false
  return Boolean(stored[category])
}

export function loadScriptWithConsent(category, src, attributes = {}) {
  if (typeof document === 'undefined') return Promise.resolve(false)
  if (!hasConsent(category)) return Promise.resolve(false)

  const existing = document.querySelector(`script[src="${src}"]`)
  if (existing) return Promise.resolve(true)

  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.async = true
    for (const [key, val] of Object.entries(attributes)) {
      script.setAttribute(key, String(val))
    }
    script.onload = () => resolve(true)
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`))
    document.head.appendChild(script)
  })
}
