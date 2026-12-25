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

/**
 * Submits a contact inquiry to Web3Forms or Formspree using Varlock-configured public keys.
 */
export async function submitContactInquiry(
  payload: ContactSubmissionPayload,
): Promise<ContactSubmissionResult> {
  if (payload.honeypotValue.trim().length > 0) {
    return { succeeded: true };
  }

  const web3FormsKey = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  const formspreeEndpoint = import.meta.env.PUBLIC_FORMSPREE_ENDPOINT?.trim();

  const subjectLine = `[${payload.selectedTopic}] Portfolio Inquiry from ${payload.senderName}`;

  if (web3FormsKey) {
    return postJsonPayload(WEB3FORMS_API_URL, {
      access_key: web3FormsKey,
      subject: subjectLine,
      from_name: payload.senderName,
      name: payload.senderName,
      email: payload.senderEmail,
      topic: payload.selectedTopic,
      message: payload.messageText,
      botcheck: "",
    });
  }

  if (formspreeEndpoint) {
    return postJsonPayload(formspreeEndpoint, {
      name: payload.senderName,
      email: payload.senderEmail,
      _subject: subjectLine,
      topic: payload.selectedTopic,
      message: payload.messageText,
    });
  }

  return {
    succeeded: false,
    errorMessage:
      "Form delivery is not configured yet. Set PUBLIC_WEB3FORMS_ACCESS_KEY or PUBLIC_FORMSPREE_ENDPOINT in .env.",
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
