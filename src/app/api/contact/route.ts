import { NextResponse } from "next/server";
import { z } from "zod";

const serverContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(4000),
});

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as unknown;
    const parsed = serverContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check your inquiry fields and try again.",
        },
        { status: 400 }
      );
    }

    // TODO: Wire this API stub to your transactional email provider (Resend/Postmark)
    // or CRM webhook (HubSpot/Pipedrive) with environment variables in production.
    console.info("[WestMount Solutions Contact Stub]", {
      receivedAt: new Date().toISOString(),
      subject: parsed.data.subject,
      emailDomain: parsed.data.email.split("@")[1] ?? "unknown",
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you — your message has been received. Our leadership desk will respond shortly.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Malformed request payload.",
      },
      { status: 400 }
    );
  }
}
