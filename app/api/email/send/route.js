import { NextResponse } from 'next/server';
import { sendOrderConfirmationEmail, sendGuestInvitationEmail } from '@/app/lib/email';

// POST - Send email
export async function POST(request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    switch (type) {
      case 'order_confirmation':
        const orderResult = await sendOrderConfirmationEmail(data);
        return NextResponse.json(orderResult);

      case 'guest_invitation':
        const { guest, invitation } = data;
        const guestResult = await sendGuestInvitationEmail(guest, invitation);
        return NextResponse.json(guestResult);

      default:
        return NextResponse.json(
          { error: 'Invalid email type' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Send email error:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
