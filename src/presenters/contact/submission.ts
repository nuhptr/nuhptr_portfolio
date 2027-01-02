/**
 * Represents validated contact inquiry data submitted from the Contact page form.
 */
export interface ContactSubmissionPayload {
  senderName: string;
  senderEmail: string;
  selectedTopic: string;
  messageText: string;
  honeypotValue: string;
}

/**
 * Represents the outcome of attempting to deliver a contact inquiry.
 */
export interface ContactSubmissionResult {
  succeeded: boolean;
  errorMessage?: string;
}

const WEB3FORMS_API_URL = "https://api.web3forms.com/submit";
const SUBMIT_COOLDOWN_MS = 15_000;
const MAX_NAME_LENGTH = 120;
const MAX_MESSAGE_LENGTH = 4000;

let lastSubmissionTimestamp = 0;

/**
 * Validates that an outbound webhook endpoint uses HTTPS before dispatching payloads.
 */
function isTrustedHttpsEndpoint(endpointUrl: string): boolean {
  try {
    return new URL(endpointUrl).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Submits a contact inquiry to Web3Forms or Formspree with input bounds and cooldown guard.
 */
export async function submitContactInquiry(
  payload: ContactSubmissionPayload,
): Promise<ContactSubmissionResult> {
  if (payload.honeypotValue.trim().length > 0) {
    return { succeeded: true };
  }

  const nowTimestamp = Date.now();
  if (nowTimestamp - lastSubmissionTimestamp < SUBMIT_COOLDOWN_MS) {
    return {
      succeeded: false,
      errorMessage: "Please wait a moment before sending another message.",
    };
  }

  const normalizedName = payload.senderName.trim().slice(0, MAX_NAME_LENGTH);
  const normalizedEmail = payload.senderEmail.trim().slice(0, 254);
  const normalizedTopic = payload.selectedTopic.trim().slice(0, 100);
  const normalizedMessage = payload.messageText.trim().slice(0, MAX_MESSAGE_LENGTH);

  const web3FormsKey = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  const formspreeEndpoint = import.meta.env.PUBLIC_FORMSPREE_ENDPOINT?.trim();
  const subjectLine = `[${normalizedTopic}] Portfolio Inquiry from ${normalizedName}`;

  if (web3FormsKey) {
    lastSubmissionTimestamp = nowTimestamp;
    return postJsonPayload(WEB3FORMS_API_URL, {
      access_key: web3FormsKey,
      subject: subjectLine,
      from_name: normalizedName,
      name: normalizedName,
      email: normalizedEmail,
      topic: normalizedTopic,
      message: normalizedMessage,
      botcheck: "",
    });
  }

  if (formspreeEndpoint && isTrustedHttpsEndpoint(formspreeEndpoint)) {
    lastSubmissionTimestamp = nowTimestamp;
    return postJsonPayload(formspreeEndpoint, {
      name: normalizedName,
      email: normalizedEmail,
      _subject: subjectLine,
      topic: normalizedTopic,
      message: normalizedMessage,
    });
  }

  return {
    succeeded: false,
    errorMessage:
      "Direct form delivery is temporarily unavailable. Please reach out via email directly.",
  };
}

/**
 * Executes a JSON POST request and normalizes network or API errors.
 */
async function postJsonPayload(
  endpointUrl: string,
  requestBody: Record<string, string>,
): Promise<ContactSubmissionResult> {
  try {
    const response = await fetch(endpointUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(requestBody),
    });
    if (!response.ok) {
      return {
        succeeded: false,
        errorMessage:
          "Unable to send message right now. Please try again or email directly.",
      };
    }
    return { succeeded: true };
  } catch {
    return {
      succeeded: false,
      errorMessage:
        "Network error while sending. Please check your connection or email directly.",
    };
  }
}
