import { NextResponse } from 'next/server';
import QRCode from 'qrcode';

// POST - Generate QR Code
export async function POST(request) {
  try {
    const body = await request.json();
    const { url, size = 256, darkColor = '#1f2937', lightColor = '#ffffff' } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Generate QR code as data URL
    const qrDataUrl = await QRCode.toDataURL(url, {
      width: size,
      margin: 2,
      color: {
        dark: darkColor,
        light: lightColor,
      },
      errorCorrectionLevel: 'H', // High error correction for logo overlay
    });

    return NextResponse.json({ 
      qrCode: qrDataUrl,
      url 
    });
  } catch (error) {
    console.error('QR generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate QR code' },
      { status: 500 }
    );
  }
}
