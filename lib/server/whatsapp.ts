// WhatsApp through Meta's Cloud API. A business may only start a conversation with an approved template,
// so NCHETA_WHATSAPP_TEMPLATE names one whose body is a single variable: the message.
import "server-only";

const token = process.env.WHATSAPP_TOKEN;
const phoneId = process.env.WHATSAPP_PHONE_ID;
const template = process.env.NCHETA_WHATSAPP_TEMPLATE;

export const whatsappReady = !!(token && phoneId && template);

/** Returns false rather than throwing: a missed message must not undo what just happened. */
export async function sendWhatsApp(to: string, text: string): Promise<boolean> {
  if (!whatsappReady) return false;
  try {
    const res = await fetch(`https://graph.facebook.com/v23.0/${phoneId}/messages`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: to.replace(/\D/g, ""),
        type: "template",
        template: {
          name: template,
          language: { code: process.env.NCHETA_WHATSAPP_LANGUAGE || "en" },
          // Template variables may not hold line breaks.
          components: [{ type: "body", parameters: [{ type: "text", text: text.replace(/\s+/g, " ") }] }],
        },
      }),
      signal: AbortSignal.timeout(5000),
    });
    // The status only, never the number.
    if (!res.ok) console.error("[ncheta] WhatsApp not sent:", res.status);
    return res.ok;
  } catch (error) {
    console.error("[ncheta] WhatsApp not sent:", error instanceof Error ? error.message : error);
    return false;
  }
}
