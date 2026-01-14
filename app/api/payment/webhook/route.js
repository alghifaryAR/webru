import { NextResponse } from 'next/server';
import { createServerClient } from '@/app/lib/supabase';
import crypto from 'crypto';

// Verify Midtrans signature
const verifySignature = (orderId, statusCode, grossAmount, serverKey) => {
  const signatureKey = crypto
    .createHash('sha512')
    .update(orderId + statusCode + grossAmount + serverKey)
    .digest('hex');
  return signatureKey;
};

// Generate invitation slug
const generateInvitationSlug = (groomName, brideName) => {
  const groom = (groomName || 'groom').toLowerCase().split(' ')[0];
  const bride = (brideName || 'bride').toLowerCase().split(' ')[0];
  const random = Math.random().toString(36).substring(2, 6);
  return `${groom}-${bride}-${random}`;
};

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      order_id,
      transaction_status,
      fraud_status,
      status_code,
      gross_amount,
      signature_key,
      payment_type
    } = body;

    console.log('Webhook received:', { order_id, transaction_status, fraud_status });

    // Verify signature in production
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    if (serverKey && !serverKey.includes('xxxx')) {
      const expectedSignature = verifySignature(order_id, status_code, gross_amount, serverKey);
      if (signature_key !== expectedSignature) {
        console.error('Invalid signature');
        return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
      }
    }

    // Determine payment status
    let paymentStatus = 'pending';
    if (transaction_status === 'capture') {
      paymentStatus = fraud_status === 'accept' ? 'paid' : 'pending';
    } else if (transaction_status === 'settlement') {
      paymentStatus = 'paid';
    } else if (['cancel', 'deny', 'expire'].includes(transaction_status)) {
      paymentStatus = 'expired';
    }

    // Check if using Supabase
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();

      // Find and update order
      const { data: order, error: findError } = await supabase
        .from('orders')
        .select('*')
        .eq('order_number', order_id)
        .single();

      if (findError || !order) {
        console.error('Order not found:', order_id);
        return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      }

      // Update order status
      const updateData = {
        payment_status: paymentStatus,
        payment_method: payment_type
      };

      if (paymentStatus === 'paid') {
        updateData.paid_at = new Date().toISOString();
      }

      const { error: updateError } = await supabase
        .from('orders')
        .update(updateData)
        .eq('id', order.id);

      if (updateError) {
        console.error('Update order error:', updateError);
        throw new Error('Failed to update order');
      }

      // Create invitation if payment successful
      if (paymentStatus === 'paid') {
        const invitationSlug = generateInvitationSlug(order.groom_name, order.bride_name);

        const { error: invError } = await supabase
          .from('invitations')
          .insert({
            order_id: order.id,
            slug: invitationSlug,
            template_slug: order.template_slug,
            groom_name: order.groom_name || '',
            groom_nickname: (order.groom_name || '').split(' ')[0],
            bride_name: order.bride_name || '',
            bride_nickname: (order.bride_name || '').split(' ')[0],
            is_published: false
          });

        if (invError) {
          console.error('Create invitation error:', invError);
          // Don't throw - order is still paid
        }

        console.log('Payment successful, invitation created:', invitationSlug);

        // Send email notification to customer
        try {
          const { sendOrderConfirmationEmail } = await import('@/app/lib/email');
          await sendOrderConfirmationEmail({
            orderNumber: order.order_number,
            customerName: order.customer_name,
            customerEmail: order.customer_email,
            templateName: order.template_name || order.template_slug,
            groomName: order.groom_name,
            brideName: order.bride_name,
            accessToken: order.access_token,
            invitationSlug: invitationSlug
          });
          console.log('📧 Email sent to:', order.customer_email);
        } catch (emailError) {
          console.error('Failed to send email:', emailError);
          // Don't fail the webhook if email fails
        }
      }
    } else {
      // Update in-memory storage (demo mode)
      const orderIndex = global.orders?.findIndex(o => o.order_number === order_id);
      
      if (orderIndex === -1 || orderIndex === undefined) {
        console.error('Order not found in memory:', order_id);
        return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      }

      global.orders[orderIndex].payment_status = paymentStatus;
      
      if (paymentStatus === 'paid') {
        global.orders[orderIndex].paid_at = new Date().toISOString();
        
        const order = global.orders[orderIndex];
        const invitationSlug = generateInvitationSlug(order.groom_name, order.bride_name);
        
        if (!global.invitations) {
          global.invitations = [];
        }
        
        global.invitations.push({
          id: crypto.randomUUID(),
          order_id: order.id,
          order_number: order.order_number,
          slug: invitationSlug,
          template_slug: order.template_slug,
          groom_name: order.groom_name || '',
          groom_nickname: (order.groom_name || '').split(' ')[0],
          bride_name: order.bride_name || '',
          bride_nickname: (order.bride_name || '').split(' ')[0],
          is_published: false,
          created_at: new Date().toISOString()
        });
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: `Order ${order_id} status updated to ${paymentStatus}` 
    });

  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

// For Midtrans GET request verification
export async function GET() {
  return NextResponse.json({ status: 'Webhook endpoint active' });
}
