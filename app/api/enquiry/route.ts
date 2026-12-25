import { NextRequest, NextResponse } from 'next/server';
import { BUSINESS_CONFIG } from '@/lib/business-config';

interface EnquiryPayload {
  serviceId?: string;
  serviceTitle?: string;
  dimensions?: string;
  quantity?: string;
  options?: string;
  customerName?: string;
  phone?: string;
  notes?: string;
  attachmentMeta?: { name?: string; size?: number; type?: string } | null;
}

const ALLOWED_SERVICES = new Set([
  'led-signboards',
  'nameplates-plates',
  'digital-offset',
  'custom-logos',
  'plastic-radium',
  'canvas-frames',
]);

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EnquiryPayload;

    const customerName = String(body.customerName ?? '').trim();
    const rawPhone = String(body.phone ?? '').replace(/[^\d+]/g, '');
    const serviceId = String(body.serviceId ?? '').trim();

    if (!ALLOWED_SERVICES.has(serviceId)) {
      return NextResponse.json(
        { ok: false, error: 'Please select a valid service.' },
        { status: 400 }
      );
    }

    if (customerName.length < 2 || customerName.length > 120) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your name (2–120 characters).' },
        { status: 400 }
      );
    }

    if (rawPhone.length < 10 || rawPhone.length > 15) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid phone or WhatsApp number.' },
        { status: 400 }
      );
    }

    if (body.attachmentMeta?.size && body.attachmentMeta.size > BUSINESS_CONFIG.uploadLimits.maxBytes) {
      return NextResponse.json(
        {
          ok: false,
          error: `Attachment exceeds maximum size of ${BUSINESS_CONFIG.uploadLimits.maxSizeLabel}.`,
        },
        { status: 400 }
      );
    }

    const hasSupabaseConfig =
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

    // Honest mode reporting: do NOT claim persistence when database credentials are not configured.
    if (!hasSupabaseConfig) {
      return NextResponse.json({
        ok: true,
        stored: false,
        mode: 'whatsapp-direct',
        message:
          'Enquiry validated. Cloud database storage is not configured yet—please send this formatted summary via WhatsApp to reach Jadhav Arts directly.',
      });
    }

    // Optional server-side Supabase REST insert when credentials are explicitly provided by owner.
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, '');
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

    const insertRes = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        service_id: serviceId,
        service_title: String(body.serviceTitle ?? '').slice(0, 160),
        dimensions: String(body.dimensions ?? '').slice(0, 120),
        quantity: String(body.quantity ?? '1').slice(0, 40),
        options_summary: String(body.options ?? '').slice(0, 400),
        customer_name: customerName,
        phone: rawPhone,
        notes: String(body.notes ?? '').slice(0, 2000),
        attachment_name: body.attachmentMeta?.name
          ? String(body.attachmentMeta.name).slice(0, 180)
          : null,
        status: 'new',
      }),
    });

    if (!insertRes.ok) {
      return NextResponse.json({
        ok: true,
        stored: false,
        mode: 'whatsapp-direct',
        message:
          'Could not reach cloud storage right now. Please send your enquiry directly on WhatsApp.',
      });
    }

    return NextResponse.json({
      ok: true,
      stored: true,
      mode: 'supabase',
      message: 'Your enquiry has been saved for Jadhav Arts to review.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
