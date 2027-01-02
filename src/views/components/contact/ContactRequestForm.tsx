import { submitContactInquiry } from "@presenters/contact/submission";
import { ContactFormFields } from "@views/components/contact/ContactFormFields";
import { ContactSubmittedNotice } from "@views/components/contact/ContactSubmittedNotice";
import { useEffect, useState, type SyntheticEvent } from "react";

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

/** Resolves the most relevant inquiry topic from a pricing plan query parameter. */
function resolveTopicFromPlan(planName: string): string {
  if (/brand/i.test(planName)) return "Brand & Art Direction";
  if (/audit|design system|ui/i.test(planName)) return "UI/UX & Design System";
  return "Product Design";
}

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

  useEffect(() => {
    const planName = new URLSearchParams(window.location.search).get("plan")?.trim();
    if (!planName) return;
    setSelectedTopic(resolveTopicFromPlan(planName));
    setMessageText((currentMessage) =>
      currentMessage.length > 0
        ? currentMessage
        : `Hi Adi, I'd like to discuss the "${planName}" package.\nTimeline & product goals: `,
    );
  }, []);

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
      <ContactSubmittedNotice
        recipientEmail={recipientEmail}
        onSendAnother={() => setIsSubmitted(false)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <ContactFormFields
        senderName={senderName}
        senderEmail={senderEmail}
        selectedTopic={selectedTopic}
        messageText={messageText}
        honeypotValue={honeypotValue}
        topics={REQUEST_TOPICS}
        onChangeName={setSenderName}
        onChangeEmail={setSenderEmail}
        onChangeTopic={setSelectedTopic}
        onChangeMessage={setMessageText}
        onChangeHoneypot={setHoneypotValue}
      />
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
        className="border-accent bg-accent hover:border-accent-hover hover:bg-accent-hover border px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-white uppercase transition-colors disabled:opacity-50"
      >
        {isSubmitting ? "Sending..." : "Send Request →"}
      </button>
    </form>
  );
}
