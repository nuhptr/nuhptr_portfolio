import { submitContactInquiry } from "@viewmodels/contact-submission.service";
import { useState, type SyntheticEvent } from "react";

interface ContactRequestFormProperties {
  recipientEmail: string;
}

const REQUEST_TOPICS = [
  "Product Design",
  "UI/UX & Design System",
  "Brand & Art Direction",
  "Web / Full-Stack Engineering",
  "Investment / Advisory",
  "Other",
];

const FIELD_CLASS =
  "mt-1.5 w-full border-b border-hairline bg-transparent py-2 text-sm text-ink placeholder:text-ink-subtle outline-none transition-colors focus:border-ink";

/**
 * Minimalist inquiry form delivering submissions via Web3Forms or Formspree with honest feedback.
 */
export function ContactRequestForm({ recipientEmail }: ContactRequestFormProperties) {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(REQUEST_TOPICS[0]);
  const [messageText, setMessageText] = useState("");
  const [honeypotValue, setHoneypotValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (submitEvent: SyntheticEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    const result = await submitContactInquiry({
      senderName,
      senderEmail,
      selectedTopic,
      messageText,
      honeypotValue,
    });
    setIsSubmitting(false);
    if (result.succeeded) {
      setIsSubmitted(true);
      setSenderName("");
      setSenderEmail("");
      setMessageText("");
      return;
    }
    setErrorMessage(result.errorMessage ?? "Unable to send your request.");
  };

  if (isSubmitted) {
    return (
      <div className="space-y-4 py-4">
        <p className="text-ink font-mono text-xs tracking-wider uppercase">
          Message Sent
        </p>
        <p className="text-ink-muted text-sm leading-relaxed">
          Thanks for reaching out. Your inquiry has been delivered directly to{" "}
          {recipientEmail || "my inbox"}.
        </p>
        <button
          type="button"
          onClick={() => setIsSubmitted(false)}
          className="text-ink font-mono text-xs uppercase underline underline-offset-4 hover:opacity-60"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        value={honeypotValue}
        onChange={(changeEvent) => setHoneypotValue(changeEvent.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-ink-muted font-mono text-[10px] tracking-wider uppercase">
            Name
          </span>
          <input
            type="text"
            required
            value={senderName}
            onChange={(changeEvent) => setSenderName(changeEvent.target.value)}
            placeholder="Your name"
            className={FIELD_CLASS}
          />
        </label>
        <label className="block">
          <span className="text-ink-muted font-mono text-[10px] tracking-wider uppercase">
            Email
          </span>
          <input
            type="email"
            required
            value={senderEmail}
            onChange={(changeEvent) => setSenderEmail(changeEvent.target.value)}
            placeholder="you@company.com"
            className={FIELD_CLASS}
          />
        </label>
      </div>
      <label className="block">
        <span className="text-ink-muted font-mono text-[10px] tracking-wider uppercase">
          Topic / Scope
        </span>
        <select
          value={selectedTopic}
          onChange={(changeEvent) => setSelectedTopic(changeEvent.target.value)}
          className={FIELD_CLASS}
        >
          {REQUEST_TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-ink-muted font-mono text-[10px] tracking-wider uppercase">
          Project Brief / Message
        </span>
        <textarea
          required
          rows={4}
          value={messageText}
          onChange={(changeEvent) => setMessageText(changeEvent.target.value)}
          placeholder="Share timeline, scope, or goals..."
          className={`${FIELD_CLASS} resize-none`}
        />
      </label>
      {errorMessage && (
        <p role="alert" className="text-xs text-amber-900">
          {errorMessage}{" "}
          {recipientEmail && (
            <a href={`mailto:${recipientEmail}`} className="underline underline-offset-4">
              Email {recipientEmail} directly
            </a>
          )}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="border-ink bg-ink text-canvas border px-5 py-2.5 font-mono text-xs uppercase transition-opacity hover:opacity-80 disabled:opacity-50"
      >
        {isSubmitting ? "Sending..." : "Send Request →"}
      </button>
    </form>
  );
}
