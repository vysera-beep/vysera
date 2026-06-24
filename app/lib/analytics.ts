// ─── Type declarations for pixel globals ─────────────────────────────────────

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    ttq?: {
      track: (event: string, params?: Record<string, unknown>) => void
      page: () => void
      identify: (params: Record<string, unknown>) => void
    }
  }
}

// ─── Meta Pixel helpers ───────────────────────────────────────────────────────

export function metaPageView() {
  window.fbq?.('track', 'PageView')
}

export function metaViewCap(capName: string, capSlug: string) {
  window.fbq?.('trackCustom', 'ViewCap', { cap_name: capName, cap_slug: capSlug })
}

export function metaWaitlistSignup(source: string) {
  window.fbq?.('trackCustom', 'WaitlistSignup', { source })
  // Also fire standard Lead event — used by Meta for ad optimisation
  window.fbq?.('track', 'Lead', { content_name: 'VYSERA Waitlist', source })
}

// ─── TikTok Pixel helpers ─────────────────────────────────────────────────────

export function tiktokPageView() {
  window.ttq?.page()
}

export function tiktokViewCap(capName: string, capSlug: string) {
  window.ttq?.track('ViewContent', { content_name: capName, content_id: capSlug })
}

export function tiktokWaitlistSignup(source: string) {
  window.ttq?.track('SubmitForm', { content_name: 'VYSERA Waitlist', source })
}

// ─── Combined helpers (fire both pixels at once) ──────────────────────────────

export function trackPageView() {
  metaPageView()
  tiktokPageView()
}

export function trackViewCap(capName: string, capSlug: string) {
  metaViewCap(capName, capSlug)
  tiktokViewCap(capName, capSlug)
}

export function trackWaitlistSignup(source: string) {
  metaWaitlistSignup(source)
  tiktokWaitlistSignup(source)
}
