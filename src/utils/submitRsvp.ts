import { WEDDING } from "../data/weddingConfig";

export type RsvpPayload = {
  name: string;
  contact: string;
  attending: "yes" | "no";
  guests: string;
  message: string;
};

function buildMessage(payload: RsvpPayload): string {
  const attendingLabel =
    payload.attending === "yes" ? "Joyfully attending" : "Sending love from afar";
  const lines = [
    `Name: ${payload.name}`,
    `Contact: ${payload.contact}`,
    `Attending: ${attendingLabel}`,
  ];
  if (payload.attending === "yes") {
    lines.push(`Guests: ${payload.guests}`);
  }
  if (payload.message.trim()) {
    lines.push(`Message: ${payload.message.trim()}`);
  }
  lines.push("", `— RSVP from ${WEDDING.groom} & ${WEDDING.bride} wedding site`);
  return lines.join("\n");
}

export type SubmitRsvpResult =
  | { ok: true }
  | { ok: false; error: string; needsActivation?: boolean };

function isActivationMessage(message: string | undefined): boolean {
  return Boolean(message && /activat/i.test(message));
}

function formSubmitEndpoint(): string {
  const id = WEDDING.rsvpFormSubmitId?.trim();
  if (id) {
    return `https://formsubmit.co/ajax/${encodeURIComponent(id)}`;
  }
  return `https://formsubmit.co/ajax/${encodeURIComponent(WEDDING.rsvpNotifyEmail.trim())}`;
}

async function submitViaWeb3Forms(
  payload: RsvpPayload,
  accessKey: string,
  attendingLabel: string,
): Promise<SubmitRsvpResult> {
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Wedding RSVP — ${payload.name} · ${attendingLabel}`,
        from_name: payload.name,
        email: payload.contact,
        message: buildMessage(payload),
      }),
    });

    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (data?.success) {
      return { ok: true };
    }

    return {
      ok: false,
      error: data?.message || "Could not send your response. Please try again.",
    };
  } catch {
    return {
      ok: false,
      error: "Network error. Check your connection and try again.",
    };
  }
}

async function submitViaFormSubmit(
  payload: RsvpPayload,
  attendingLabel: string,
): Promise<SubmitRsvpResult> {
  const res = await fetch(formSubmitEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.contact,
      message: buildMessage(payload),
      _subject: `Wedding RSVP — ${payload.name} · ${attendingLabel}`,
      _template: "table",
      _captcha: "false",
    }),
  });

  const data = (await res.json().catch(() => null)) as { success?: string; message?: string } | null;
  const apiMessage = data?.message ?? "";

  if (isActivationMessage(apiMessage)) {
    return {
      ok: false,
      needsActivation: true,
      error:
        "FormSubmit needs activation. In Gmail: long-press “Activate Form” → Copy link → open in Chrome/Safari (not inside Gmail). Or add a free Web3Forms key in weddingConfig (see comment).",
    };
  }

  if (!res.ok || data?.success === "false") {
    return {
      ok: false,
      error: apiMessage || "Could not send your response. Please try again or message us directly.",
    };
  }

  return { ok: true };
}

/** Sends RSVP to velupvm1209@gmail.com — Web3Forms (preferred) or FormSubmit. */
export async function submitRsvp(payload: RsvpPayload): Promise<SubmitRsvpResult> {
  const web3Key = WEDDING.rsvpWeb3FormsAccessKey?.trim() ?? "";
  const inbox = WEDDING.rsvpNotifyEmail.trim();
  const hasFormSubmit = Boolean(WEDDING.rsvpFormSubmitId?.trim() || inbox.includes("@"));

  if (!web3Key && !hasFormSubmit) {
    return {
      ok: false,
      error: "RSVP is not configured. Set rsvpWeb3FormsAccessKey or FormSubmit ids in weddingConfig.ts.",
    };
  }

  const attendingLabel =
    payload.attending === "yes" ? "Joyfully attending" : "Sending love from afar";

  try {
    if (web3Key) {
      return await submitViaWeb3Forms(payload, web3Key, attendingLabel);
    }
    return await submitViaFormSubmit(payload, attendingLabel);
  } catch {
    return {
      ok: false,
      error: "Network error. Check your connection and try again.",
    };
  }
}