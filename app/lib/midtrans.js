import midtransClient from 'midtrans-client';

// Create Snap instance
export const snap = new midtransClient.Snap({
  isProduction: process.env.MIDTRANS_IS_PRODUCTION === 'true',
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.MIDTRANS_CLIENT_KEY
});

// Create Core API instance (for checking transaction status)
export const coreApi = new midtransClient.CoreApi({
  isProduction: process.env.MIDTRANS_IS_PRODUCTION === 'true',
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.MIDTRANS_CLIENT_KEY
});

// Create transaction parameter
export const createTransactionParam = (order) => {
  return {
    transaction_details: {
      order_id: order.orderNumber,
      gross_amount: order.amount
    },
    customer_details: {
      first_name: order.customerName,
      email: order.customerEmail,
      phone: order.customerPhone
    },
    item_details: [
      {
        id: order.templateSlug,
        price: order.amount,
        quantity: 1,
        name: `Template: ${order.templateName}`
      }
    ],
    callbacks: {
      finish: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?order=${order.orderNumber}`,
      error: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/error?order=${order.orderNumber}`,
      pending: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/pending?order=${order.orderNumber}`
    }
  };
};
