interface ContactSubmittedNoticeProperties {
  recipientEmail: string;
  onSendAnother: () => void;
}

/**
 * Displays confirmation feedback after a contact inquiry is successfully delivered.
 */
export function ContactSubmittedNotice({
  recipientEmail,
  onSendAnother,
}: ContactSubmittedNoticeProperties) {
  return (
    <div className="space-y-4 py-4">
      <p className="text-ink font-mono text-xs tracking-wider uppercase">Message Sent</p>
      <p className="text-ink-muted leading-description text-sm">
        Thanks for reaching out. Your inquiry has been delivered directly to{" "}
        {recipientEmail || "my inbox"}.
      </p>
      <button
        type="button"
        onClick={onSendAnother}
        className="text-ink font-mono text-xs uppercase underline underline-offset-4 hover:opacity-60"
      >
        Send Another Request
      </button>
    </div>
  );
}
