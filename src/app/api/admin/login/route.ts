import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

const loginSchema = z.object({
  loginId: z.string().trim().min(3),
  password: z.string().min(6),
});

function timingSafeMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function POST(request: Request) {
  const configuredId = process.env.ADMIN_LOGIN_ID;
  const configuredPass = process.env.ADMIN_PASSWORD;

  if (!configuredId || !configuredPass) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Admin credentials are not configured yet. Set ADMIN_LOGIN_ID and ADMIN_PASSWORD in environment variables.",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as unknown;
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Enter a valid Admin ID and password." },
        { status: 400 }
      );
    }

    const valid =
      timingSafeMatch(parsed.data.loginId, configuredId) &&
      timingSafeMatch(parsed.data.password, configuredPass);

    if (!valid) {
      return NextResponse.json(
        { ok: false, message: "Invalid admin credentials." },
        { status: 401 }
      );
    }

    const secret =
      process.env.ADMIN_SESSION_SECRET ?? `${configuredId}:${configuredPass}`;
    const token = crypto
      .createHmac("sha256", secret)
      .update(configuredId)
      .digest("hex");

    const cookieStore = await cookies();
    cookieStore.set("westmount_admin_session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return NextResponse.json({
      ok: true,
      message: "Authenticated.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed login request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("westmount_admin_session");
  return NextResponse.json({ ok: true });
}
