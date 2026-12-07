import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value: FormDataEntryValue | null) =>
  typeof value === 'string' ? value.trim() : '';

export async function POST(req: NextRequest) {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot field: real visitors never see it, so a value means a bot.
  // Report success so the bot has nothing to retry against.
  if (text(formData.get('company'))) {
    return NextResponse.json({ message: 'Your message has been sent.' });
  }

  const name = text(formData.get('name'));
  const email = text(formData.get('email'));
  const message = text(formData.get('message'));

  if (!name || !email || !message) {
    return NextResponse.json(
      { message: 'Name, email and message are all required.' },
      { status: 400 },
    );
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 200) {
    return NextResponse.json(
      { message: 'That email address does not look right.' },
      { status: 400 },
    );
  }
  if (name.length > 120 || message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { message: 'Message must be between 10 and 5,000 characters.' },
      { status: 400 },
    );
  }

  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!user || !pass) {
    console.error('Contact form: EMAIL_USER or EMAIL_PASS is not set.');
    return NextResponse.json(
      { message: 'The form is not available right now.' },
      { status: 503 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });

    await transporter.sendMail({
      // Gmail only sends as the authenticated account; replies go to the visitor.
      from: `"namanraj.dev contact form" <${user}>`,
      to: user,
      replyTo: `"${name.replace(/["\r\n]/g, '')}" <${email}>`,
      subject: `Portfolio message from ${name.replace(/[\r\n]/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return NextResponse.json({ message: 'Your message has been sent.' });
  } catch (error) {
    // Log the failure reason only, never the visitor's message or address.
    console.error(
      'Contact form: sending failed:',
      error instanceof Error ? error.message : 'unknown error',
    );
    return NextResponse.json(
      { message: 'Sending failed. Please try again.' },
      { status: 502 },
    );
  }
}
