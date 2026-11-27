import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contactSchema";

export const runtime = "nodejs";

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Contact form handler.
 * - With RESEND_API_KEY set, sends an email via Resend (https://resend.com).
 *   Optional: CONTACT_TO_EMAIL (recipient) and CONTACT_FROM_EMAIL (verified sender).
 * - Without it, logs the submission to the server console.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Validation failed", issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const data = parsed.data;

  // Silently accept bot submissions caught by the honeypot
  if (data.website) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("[contact] RESEND_API_KEY not set. Submission:", { ...data, website: undefined });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "One Solutions <onboarding@resend.dev>";
  if (!to) {
    console.error("[contact] CONTACT_TO_EMAIL is not set; cannot deliver.");
    return NextResponse.json({ ok: false, error: "Email not configured" }, { status: 500 });
  }

  const rows = [
    ["Name", data.name],
    ["Company", data.company],
    ["Email", data.email],
    ["Phone", data.phone || "-"],
    ["Industry", data.industry],
    ["Service interest", data.service],
  ]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#475569"><b>${k}</b></td><td>${escape(v)}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `New enquiry: ${data.company} (${data.service})`,
      html: `<h2>New website enquiry</h2><table>${rows}</table><p style="white-space:pre-wrap">${escape(data.message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "Could not send message" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
