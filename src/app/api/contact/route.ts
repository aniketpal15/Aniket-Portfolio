import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(100),
  email: z.string().trim().email('Please provide a valid email address.'),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters.').max(160),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(4000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? 'Invalid form submission.';
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const { name, email, subject, message } = parsed.data;
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'aniketpal863@gmail.com';

    if (apiKey) {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [toEmail],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      });

      if (error) {
        return NextResponse.json(
          { error: 'Email delivery failed. Please reach out directly at aniketpal863@gmail.com.' },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { ok: true, mode: 'resend', message: 'Message delivered! Aniket will reply soon.' },
        { status: 200 }
      );
    }

    // Graceful fallback when RESEND_API_KEY is not configured in local development
    console.info('[Portfolio Contact Submission]', { name, email, subject, message });

    return NextResponse.json(
      {
        ok: true,
        mode: 'logged',
        message: 'Message validated and received! (Configure RESEND_API_KEY in .env.local for live email delivery.)',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'Malformed JSON request.' }, { status: 400 });
  }
}
