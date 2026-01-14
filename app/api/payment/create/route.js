import { NextResponse } from 'next/server';
import { createServerClient } from '@/app/lib/supabase';
import { v4 as uuidv4 } from 'uuid';

// Generate order number
const generateOrderNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `WED-${year}${month}-${random}`;
};

// Generate access token
const generateAccessToken = () => {
  return Math.random().toString(36).substring(2) + 
         Math.random().toString(36).substring(2) + 
         Date.now().toString(36);
};

export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      templateSlug, 
      templateName, 
      amount, 
      customerName, 
      customerEmail, 
      customerPhone,
      groomName,
      brideName 
    } = body;

    // Validate required fields
    if (!templateSlug || !customerName || !customerEmail || !customerPhone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const orderNumber = generateOrderNumber();
    const accessToken = generateAccessToken();
    const orderId = uuidv4();

    // Create order object
    const orderData = {
      id: orderId,
      order_number: orderNumber,
      template_slug: templateSlug,
      template_name: templateName,
      amount,
      customer_name: customerName,
      customer_email: customerEmail,
      customer_phone: customerPhone,
      groom_name: groomName,
      bride_name: brideName,
      payment_status: 'pending',
      access_token: accessToken
    };

    // Initialize Supabase and Midtrans
    const supabase = createServerClient();
    let snapToken = null;
    let useDatabase = false;

    // Check if Supabase is configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && !supabaseUrl.includes('your-project')) {
      useDatabase = true;
      
      // Insert order to database
      const { data: order, error } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single();

      if (error) {
        console.error('Supabase insert error:', error);
        throw new Error('Failed to create order in database');
      }
    }

    // Create Midtrans transaction
    try {
      const serverKey = process.env.MIDTRANS_SERVER_KEY;
      
      if (serverKey && !serverKey.includes('xxxx')) {
        // Real Midtrans integration
        const midtransClient = await import('midtrans-client');
        const snap = new midtransClient.default.Snap({
          isProduction: process.env.MIDTRANS_IS_PRODUCTION === 'true',
          serverKey: serverKey,
          clientKey: process.env.MIDTRANS_CLIENT_KEY
        });

        const parameter = {
          transaction_details: {
            order_id: orderNumber,
            gross_amount: amount
          },
          customer_details: {
            first_name: customerName,
            email: customerEmail,
            phone: customerPhone
          },
          item_details: [
            {
              id: templateSlug,
              price: amount,
              quantity: 1,
              name: `Template: ${templateName}`
            }
          ],
          callbacks: {
            finish: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/success?order=${orderNumber}`,
            error: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/error?order=${orderNumber}`,
            pending: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/pending?order=${orderNumber}`
          }
        };

        const transaction = await snap.createTransaction(parameter);
        snapToken = transaction.token;

        // Update order with payment ID
        if (useDatabase) {
          await supabase
            .from('orders')
            .update({ payment_id: transaction.token })
            .eq('id', orderId);
        }
      } else {
        // Demo mode - simulate payment
        snapToken = 'demo-' + orderNumber;
      }
    } catch (midtransError) {
      console.error('Midtrans error:', midtransError);
      // Fallback to demo mode
      snapToken = 'demo-' + orderNumber;
    }

    // If no database, store in memory for demo
    if (!useDatabase) {
      if (!global.orders) {
        global.orders = [];
      }
      global.orders.push({
        ...orderData,
        paymentId: snapToken,
        createdAt: new Date().toISOString()
      });
    }

    return NextResponse.json({
      success: true,
      orderNumber,
      orderId,
      snapToken,
      accessToken,
      message: 'Order created successfully'
    });

  } catch (error) {
    console.error('Create payment error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create payment' },
      { status: 500 }
    );
  }
}
