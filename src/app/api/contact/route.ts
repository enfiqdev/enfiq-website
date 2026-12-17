import { NextResponse } from "next/server";

interface QuickPayload {
  formType: "quick";
  email: string;
  message: string;
}

interface FullContactPayload {
  formType: "contact";
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
}

type ContactPayload = QuickPayload | FullContactPayload;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (!webhookUrl) {
      return NextResponse.json(
        { error: "GOOGLE_SHEETS_WEBHOOK_URL is not configured yet." },
        { status: 500 }
      );
    }

    if (!body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Email and message are required." },
        { status: 400 }
      );
    }

    const isFull = body.formType === "contact";
    if (isFull && (!body.firstName?.trim() || !body.lastName?.trim())) {
      return NextResponse.json(
        { error: "First name and last name are required." },
        { status: 400 }
      );
    }

    const sheetPayload = isFull
      ? {
          sheetName: "Contact Form",
          timestamp: new Date().toISOString(),
          firstName: body.firstName?.trim() ?? "",
          lastName: body.lastName?.trim() ?? "",
          email: body.email.trim(),
          phone: body.phone?.trim() ?? "",
          message: body.message.trim(),
        }
      : {
          sheetName: "Quick Leads",
          timestamp: new Date().toISOString(),
          email: body.email.trim(),
          message: body.message.trim(),
        };

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sheetPayload),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to save submission to Google Sheets." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
