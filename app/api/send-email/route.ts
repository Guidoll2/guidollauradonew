import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getContactEmailTemplate } from '@/lib/email-template';
import { contactEmail } from '@/lib/site';

function invalidRequest() {
  return NextResponse.json({ success: false, error: 'Revisa los campos del formulario' }, { status: 400 });
}

function readField(value: unknown, limit: number) {
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  return text.length <= limit ? text : undefined;
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) return invalidRequest();

  const fields = body as Record<string, unknown>;
  if (fields.website) return NextResponse.json({ success: true });

  const name = readField(fields.name, 100);
  const email = readField(fields.email, 254);
  const message = readField(fields.message, 3000);
  const company = readField(fields.company ?? '', 150);
  const source = readField(fields.source ?? '', 400);
  if (!name || /[\r\n]/.test(name) || !email || !/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(email)
    || !message || company === undefined || source === undefined || (fields.company !== undefined && !company)) {
    return invalidRequest();
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    return NextResponse.json({ success: false, error: 'Servicio de correo no disponible' }, { status: 503 });
  }

  const port = Number(process.env.SMTP_PORT || '587');
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.mailersend.net',
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });

  try {
    await transporter.sendMail({
      from: { name: 'Contacto Portfolio', address: process.env.SMTP_FROM || user },
      to: process.env.ADMIN_EMAIL || contactEmail,
      subject: company ? `Nueva consulta profesional de ${name}` : `Nuevo mensaje de ${name}`,
      html: getContactEmailTemplate({
        name,
        email,
        message: [
          company && `Empresa o actividad: ${company}`,
          source && `Origen: ${source}`,
          message,
        ].filter(Boolean).join('\n\n'),
      }),
      replyTo: email,
    });

    return NextResponse.json({ success: true, message: 'Email enviado correctamente' });
  } catch (error) {
    console.error('Contact email failed:', error);
    return NextResponse.json({ success: false, error: 'No se pudo enviar el mensaje' }, { status: 500 });
  }
}
