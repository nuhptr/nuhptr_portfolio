interface ContactFormFieldsProperties {
  senderName: string;
  senderEmail: string;
  selectedTopic: string;
  messageText: string;
  honeypotValue: string;
  topics: string[];
  onChangeName: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onChangeTopic: (value: string) => void;
  onChangeMessage: (value: string) => void;
  onChangeHoneypot: (value: string) => void;
}

const FIELD_CLASS =
  "mt-1.5 w-full border-b border-solid border-hairline bg-transparent py-2 text-sm text-ink placeholder:text-ink-subtle outline-none transition-colors focus:border-ink";

/**
 * Renders the controlled input fields for the minimalist contact inquiry form.
 */
export function ContactFormFields({
  senderName,
  senderEmail,
  selectedTopic,
  messageText,
  honeypotValue,
  topics,
  onChangeName,
  onChangeEmail,
  onChangeTopic,
  onChangeMessage,
  onChangeHoneypot,
}: ContactFormFieldsProperties) {
  return (
    <>
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        value={honeypotValue}
        onChange={(changeEvent) => onChangeHoneypot(changeEvent.target.value)}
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
            onChange={(changeEvent) => onChangeName(changeEvent.target.value)}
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
            onChange={(changeEvent) => onChangeEmail(changeEvent.target.value)}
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
          onChange={(changeEvent) => onChangeTopic(changeEvent.target.value)}
          className={FIELD_CLASS}
        >
          {topics.map((topic) => (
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
          rows={3}
          value={messageText}
          onChange={(changeEvent) => onChangeMessage(changeEvent.target.value)}
          placeholder="Share timeline, scope, or goals..."
          className={`${FIELD_CLASS} resize-none leading-snug`}
        />
      </label>
    </>
  );
}
