import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  industry?: string;
  service?: string;
  details?: string;
  website?: string;
};

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot field: silently accept likely bot submissions.
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });

    const name = clean(body.name, 100);
    const email = clean(body.email, 180);
    const company = clean(body.company, 150);
    const phone = clean(body.phone, 40);
    const industry = clean(body.industry, 120);
    const service = clean(body.service, 120);
    const details = clean(body.details, 4000);

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !service || details.length < 10) {
      return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !to || !from) {
      return NextResponse.json(
        { error: "The enquiry form is not connected to an email service yet. Please use the email or WhatsApp contact option." },
        { status: 503 }
      );
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website enquiry: ${service} – ${name}`,
        text: [
          "New enquiry from the PixelLift Solutions website",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || "Not provided"}`,
          `Phone: ${phone || "Not provided"}`,
          `Industry: ${industry || "Not provided"}`,
          `Service: ${service}`,
          "",
          "Requirement:",
          details
        ].join("\n")
      })
    });

    if (!emailResponse.ok) {
      return NextResponse.json({ error: "We couldn't deliver your enquiry right now. Please try again or contact us directly." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please refresh the page and try again." }, { status: 400 });
  }
}
