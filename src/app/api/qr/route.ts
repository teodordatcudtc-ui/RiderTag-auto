import QRCode from "qrcode";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  if (!slug || slug.length < 6 || slug.length > 64) {
    return new NextResponse("Not found", { status: 404 });
  }

  const base =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ?? request.nextUrl.origin;
  const url = `${base}/p/${slug}`;

  try {
    const png = await QRCode.toBuffer(url, {
      type: "png",
      width: 640,
      margin: 2,
      errorCorrectionLevel: "M",
      color: { dark: "#0A0A0AFF", light: "#F0EDE6FF" },
    });
    return new NextResponse(new Uint8Array(png), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch {
    return new NextResponse("Error", { status: 500 });
  }
}
