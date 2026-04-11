import "server-only";

// EmailProvider — the integration interface for any outbound mail.
// The reference implementation logs to the server console rather than
// sending real mail. A real shell would swap this for an SES / Postmark
// / Resend backed implementation without changing call sites.

export interface EmailMessage {
  to: string;
  subject: string;
  body: string;
  /** Optional structured tag so callers can group/log by reason. */
  tag?: string;
}

export interface EmailProvider {
  readonly name: string;
  send(message: EmailMessage): Promise<{ ok: true } | { ok: false; error: string }>;
}

class ConsoleEmailProvider implements EmailProvider {
  readonly name = "console-email";
  async send(message: EmailMessage) {
    // Surface in server logs so the reference implementation is debuggable
    // without a real ESP.
    console.log(
      `[email:${message.tag ?? "generic"}] → ${message.to}\n  ${message.subject}\n  ${message.body.replace(/\n/g, "\n  ")}`
    );
    return { ok: true } as const;
  }
}

export const emailProvider: EmailProvider = new ConsoleEmailProvider();

/** Address used for staff moderation alerts. Configurable via env. */
export const STAFF_MODERATION_INBOX =
  process.env.GROOVE_MOD_INBOX ?? "moderation@grooveatlas.example";
