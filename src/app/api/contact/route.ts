import { NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Please provide a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid input.";
      return NextResponse.json(
        { ok: false, error: firstIssue, issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;
    const toEmail = process.env.CONTACT_TO_EMAIL || "aniketpal863@gmail.com";

    // Option 1: Resend API if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Email service failed to deliver message." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "resend",
        message: "Thank you! Your message has been delivered to Aniket.",
      });
    }

    // Option 2: Nodemailer SMTP if SMTP_* credentials are configured
    if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== "false",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER,
        to: toEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      });

      return NextResponse.json({
        ok: true,
        mode: "smtp",
        message: "Thank you! Your message has been delivered to Aniket.",
      });
    }

    // Do not report success in production when delivery is not configured.
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          ok: false,
          error: "Email delivery is not configured yet. Please try again later.",
        },
        { status: 503 }
      );
    }

    // Graceful local preview fallback when SMTP/Resend env vars are unset.
    return NextResponse.json({
      ok: true,
      mode: "preview",
      message:
        "Message validated! (Preview mode: add RESEND_API_KEY or SMTP_* in .env.local for live email delivery.)",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed request payload." },
      { status: 400 }
    );
  }
}
