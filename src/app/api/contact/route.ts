import { NextResponse } from "next/server";
import { z } from "zod";

const serverContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(4000),
});

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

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

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Email service is not configured yet. Please write directly to info@westmountsolutions.co or call +91 93153 98995.",
        },
        { status: 503 }
      );
    }

    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || "westmountsolutionkk@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "WestMount Solutions <onboarding@resend.dev>";

    const { name, email, subject, message } = parsed.data;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[WestMount Solutions Inquiry] ${subject}`,
        text: [
          `New website inquiry from ${name} (${email})`,
          `Subject: ${subject}`,
          "",
          message,
        ].join("\n"),
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0A1333;">
            <h2 style="margin: 0 0 12px;">New Inquiry — WestMount Solutions</h2>
            <p style="margin: 4px 0;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 4px 0;"><strong>Email:</strong> ${safeEmail}</p>
            <p style="margin: 4px 0;"><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border: 0; border-top: 1px solid #dbe4f3; margin: 16px 0;" />
            <p style="margin: 0; white-space: normal;">${safeMessage}</p>
          </div>
        `,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text().catch(() => "");
      console.error("[WestMount Resend Error]", resendResponse.status, errorText);
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unable to deliver your message right now. Please email info@westmountsolutions.co or call +91 93153 98995.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you — your message has been sent. Our leadership desk will respond shortly.",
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
