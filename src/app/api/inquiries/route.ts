import { NextResponse } from "next/server";

type InquiryPayload = {
  name?: string;
  company?: string;
  phone?: string;
  details?: string;
};

function isValidPhone(phone: string): boolean {
  return /^\+?[\d\s()-]{7,20}$/.test(phone);
}

function sanitizeText(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export async function POST(request: Request) {
  const payload = (await request.json()) as InquiryPayload;

  const name = sanitizeText(payload.name ?? "");
  const company = sanitizeText(payload.company ?? "");
  const phone = sanitizeText(payload.phone ?? "");
  const details = sanitizeText(payload.details ?? "");

  if (!name || !company || !phone || !details) {
    return NextResponse.json({ message: "Please complete all required fields." }, { status: 400 });
  }

  if (!isValidPhone(phone)) {
    return NextResponse.json({ message: "Please enter a valid phone number." }, { status: 400 });
  }

  if (details.length < 12) {
    return NextResponse.json({ message: "Please provide a bit more project detail." }, { status: 400 });
  }

  if (name.length > 100 || company.length > 120 || details.length > 2000) {
    return NextResponse.json({ message: "Input exceeds maximum allowed length." }, { status: 400 });
  }

  console.info("[inquiry_received]", {
    name,
    company,
    phone,
    details,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ message: "Thanks. We received your enquiry and will respond within 4 business hours." });
}
