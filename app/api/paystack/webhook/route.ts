// Paystack tells us here when money arrives, even if the customer closed the page.
import { handle } from "@/lib/server/http";
import { confirmPayment, signedByPaystack } from "@/lib/server/shop/paystack";

export function POST(request: Request) {
  return handle(async () => {
    const body = await request.text();
    if (!signedByPaystack(body, request.headers.get("x-paystack-signature"))) return new Response(null, { status: 401 });
    const event = JSON.parse(body);
    // A failure here makes Paystack send the message again.
    if (event.event === "charge.success") await confirmPayment(String(event.data?.reference ?? ""));
    return new Response(null, { status: 200 });
  });
}
