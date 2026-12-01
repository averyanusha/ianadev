"use server"
import { ContactSchema, type ContactForm} from "@/lib/contactSchema";
import { resend } from "@/lib/resend";
import { headers } from "next/headers";
import { escapeHtml } from "../escapeHtml";
import { rateLimit } from "@/lib/rateLimit";

export async function submitContactForm(form: ContactForm) {
  const result = ContactSchema.safeParse(form);
  if (!result.success) {
    return {ok: false, code: 'INVALID_INPUT'}
  }

  const { fullName, email, company, message } = result.data;
  const html = `<h2>New message from your portfolio</h2>
  <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
  <p><strong>Email:</strong> ${escapeHtml(email)}</p>
  ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
  <p><strong>Message:</strong></p>
  <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
`;

  try {
    const headerList = await headers();
    const forwardedFor = headerList.get('x-forwarded-for');
    const ip = forwardedFor ? forwardedFor.split(',')[0].trim() : 'anonymous';
    const { success } = await rateLimit.limit(ip);
    if (!success) {
      return { ok: false, code: 'RATE_LIMITED' }
    }

    const { error } = await resend.emails.send({
      from: "Portfolio contact form <noreply@ianadev.com>",
      to: ['averyanusha@gmail.com'],
      subject: `You got a new form submission`,
      html: html,
    });
    if (error) {
      console.error(error);
      return { ok: false, code: 'SEND_FAILED'};
    }

    return { ok: true };
  } catch(error) {
    console.error(error);
    return { ok: false, code: 'SEND_FAILED' };
  }
}