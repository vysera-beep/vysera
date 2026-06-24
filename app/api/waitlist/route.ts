import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID!
const FROM = 'VYSERA <hello@vysera.store>'

// ─── Welcome email HTML ───────────────────────────────────────────────────────
function welcomeEmailHtml(firstName: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VYSERA — You're on the list.</title>
</head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:60px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">

          <!-- Logo -->
          <tr>
            <td style="padding:0 40px 48px;text-align:left;">
              <span style="font-family:Georgia,serif;font-size:28px;font-weight:300;color:#f5f3ee;letter-spacing:0.15em;">VYSERA</span>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 40px 48px;">
              <div style="height:1px;background:rgba(245,243,238,0.1);"></div>
            </td>
          </tr>

          <!-- Headline -->
          <tr>
            <td style="padding:0 40px 24px;">
              <p style="margin:0;font-family:Georgia,serif;font-size:36px;font-weight:300;color:#f5f3ee;line-height:1.2;font-style:italic;">
                You&rsquo;re on the list${firstName ? `, ${firstName}` : ''}.
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:0 40px 40px;">
              <p style="margin:0 0 16px;font-size:14px;color:rgba(245,243,238,0.55);line-height:1.8;letter-spacing:0.02em;">
                Each piece in the VYSERA collection is designed once, produced in a defined
                quantity, and never restocked. You&rsquo;ll be among the first to know when
                drops go live.
              </p>
              <p style="margin:0;font-size:14px;color:rgba(245,243,238,0.55);line-height:1.8;letter-spacing:0.02em;">
                Until then &mdash; follow us for previews.
              </p>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:0 40px 48px;">
              <a href="https://www.instagram.com/vysera.ro"
                 style="display:inline-block;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#0a0a0a;background:#f5f3ee;text-decoration:none;padding:14px 32px;">
                @VYSERA
              </a>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 40px 32px;">
              <div style="height:1px;background:rgba(245,243,238,0.08);"></div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:0 40px 60px;">
              <p style="margin:0;font-size:11px;color:rgba(245,243,238,0.2);letter-spacing:0.08em;line-height:1.8;">
                &copy; 2026 VYSERA. All rights reserved.<br />
                You received this because you joined the VYSERA waitlist.<br />
                <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:rgba(245,243,238,0.3);text-decoration:underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

// ─── POST — add contact + send welcome email ──────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, instagram, source, capSlug, capName } = body as {
      name?: string
      email?: string
      instagram?: string | null
      source?: string
      capSlug?: string | null
      capName?: string | null
    }

    // Validate email
    if (!email || typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
      return NextResponse.json({ error: 'Valid email required.' }, { status: 400 })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const firstName = name?.trim().split(' ')[0] ?? ''
    const lastName = name?.trim().split(' ').slice(1).join(' ') ?? ''

    // ── 1. Add / update contact in Resend Audience ──────────────────────────
    const contactRes = await resend.contacts.create({
      audienceId: AUDIENCE_ID,
      email: normalizedEmail,
      firstName: firstName || undefined,
      lastName: lastName || undefined,
      unsubscribed: false,
    })

    if (contactRes.error) {
      console.error('Resend contacts error:', contactRes.error)
      // If duplicate, Resend returns an error but the contact exists — treat as success
      if (!contactRes.error.message?.toLowerCase().includes('already')) {
        return NextResponse.json({ error: 'Could not add to waitlist.' }, { status: 500 })
      }
    }

    // ── 2. Send welcome email ────────────────────────────────────────────────
    // Only send on first meaningful signup (waitlist form or hero — not every cap notify click)
    if (source === 'waitlist' || source === 'hero') {
      const subject = source === 'waitlist'
        ? "You're on the VYSERA waitlist."
        : "VYSERA — Early access registered."

      await resend.emails.send({
        from: FROM,
        to: normalizedEmail,
        subject,
        html: welcomeEmailHtml(firstName),
      })
    }

    // ── 3. Internal notification for cap-specific signups ───────────────────
    if (source === 'cap-notify' && capName) {
      await resend.emails.send({
        from: FROM,
        to: 'hello@vysera.store',
        subject: `Drop interest: ${capName}`,
        html: `<p style="font-family:monospace;font-size:13px;">
          <strong>Email:</strong> ${normalizedEmail}<br/>
          <strong>Cap:</strong> ${capName} (${capSlug ?? ''})<br/>
          <strong>Instagram:</strong> ${instagram ?? '—'}<br/>
          <strong>Source:</strong> ${source}
        </p>`,
      })
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('Waitlist API error:', err)
    return NextResponse.json({ error: 'Server error. Try again.' }, { status: 500 })
  }
}

// ─── GET — health check only (do not expose contact list publicly) ────────────
export async function GET() {
  return NextResponse.json({ status: 'ok' }, { status: 200 })
}
