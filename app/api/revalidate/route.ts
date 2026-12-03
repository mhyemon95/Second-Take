import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

const VALID_TAGS = new Set(["movie", "review", "genre", "siteSettings"]);

interface WebhookPayload {
  _type?: string;
}

/**
 * Sanity webhook handler for on-demand ISR.
 * Configure a Sanity GROQ webhook pointing to POST /api/revalidate with the same SANITY_REVALIDATE_SECRET.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: "SANITY_REVALIDATE_SECRET is not configured." }, { status: 500 });
  }

  try {
    const { isValidSignature, body } = await parseBody<WebhookPayload>(request, secret);
    if (!isValidSignature) {
      return NextResponse.json({ message: "Invalid webhook signature." }, { status: 401 });
    }

    const type = body?._type;
    if (type && VALID_TAGS.has(type)) {
      revalidateTag(type);
      if (type === "review") revalidateTag("movie");
      return NextResponse.json({ revalidated: true, tag: type });
    }

    // Unknown or bulk payload: revalidate all content tags.
    for (const tag of VALID_TAGS) revalidateTag(tag);
    return NextResponse.json({ revalidated: true, tags: [...VALID_TAGS] });
  } catch (err) {
    console.error("[revalidate] Webhook error:", err);
    return NextResponse.json({ message: "Error processing webhook." }, { status: 500 });
  }
}
