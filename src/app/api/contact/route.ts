import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const serverContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s().-]{7,25}$/),
  company: z.string().trim().max(160).optional(),
  services: z.array(z.string().trim().min(1).max(120)).min(1),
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
          message: "Please complete all required inquiry fields and try again.",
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

    const { name, email, phone, company, services, message } = parsed.data;
    const servicesList = services.join(", ");
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeCompany = company ? escapeHtml(company) : "";
    const safeServices = escapeHtml(servicesList);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[WestMount Solutions Inquiry] ${name} — ${servicesList}`,
      text: [
        "New website inquiry — WestMount Solutions",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone}`,
        ...(company ? [`Company / Website: ${company}`] : []),
        `Services Requested: ${servicesList}`,
        "",
        "Project Details:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0A1333;">
          <h2 style="margin: 0 0 14px;">New Inquiry — WestMount Solutions</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin: 4px 0;"><strong>Phone / WhatsApp:</strong> ${safePhone}</p>
          ${safeCompany ? `<p style="margin: 4px 0;"><strong>Company / Website:</strong> ${safeCompany}</p>` : ""}
          <p style="margin: 4px 0;"><strong>Services Requested:</strong> ${safeServices}</p>
          <hr style="border: 0; border-top: 1px solid #dbe4f3; margin: 16px 0;" />
          <p style="margin: 0 0 6px;"><strong>Project Details &amp; Goals:</strong></p>
          <p style="margin: 0; white-space: normal;">${safeMessage}</p>
        </div>
      `,
    });

    if (error || !data?.id) {
      console.error("[WestMount Resend Error]", error?.message ?? "Unknown");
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
      id: data.id,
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
