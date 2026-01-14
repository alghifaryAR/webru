// Email service using Resend
import { Resend } from 'resend';

// Lazy initialization to avoid build-time errors when API key is not set
let resend = null;

function getResendClient() {
  if (!resend && process.env.RESEND_API_KEY) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}

// Generate email HTML for order confirmation
const generateOrderConfirmationEmail = (order) => {
  const dashboardUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://webru.id'}/dashboard?token=${order.accessToken}`;
  const invitationUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://webru.id'}/undangan/${order.invitationSlug}`;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Pembayaran Berhasil - Webru</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
              
              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center;">
                  <h1 style="color: #ffffff; margin: 0; font-size: 32px;">💒 Webru</h1>
                  <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0; font-size: 16px;">Undangan Digital Premium</p>
                </td>
              </tr>

              <!-- Success Icon -->
              <tr>
                <td style="padding: 40px 40px 20px; text-align: center;">
                  <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius: 50%; margin: 0 auto; display: flex; align-items: center; justify-content: center;">
                    <span style="font-size: 40px; line-height: 80px;">🎉</span>
                  </div>
                  <h2 style="color: #1f2937; margin: 20px 0 10px; font-size: 28px;">Pembayaran Berhasil!</h2>
                  <p style="color: #6b7280; margin: 0; font-size: 16px;">Terima kasih telah memesan undangan digital di Webru</p>
                </td>
              </tr>

              <!-- Order Info -->
              <tr>
                <td style="padding: 20px 40px;">
                  <div style="background: #f8fafc; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">
                          <span style="color: #6b7280; font-size: 14px;">No. Pesanan</span><br>
                          <strong style="color: #1f2937; font-size: 18px;">${order.orderNumber}</strong>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">
                          <span style="color: #6b7280; font-size: 14px;">Template</span><br>
                          <strong style="color: #1f2937; font-size: 16px;">${order.templateName}</strong>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0;">
                          <span style="color: #6b7280; font-size: 14px;">Mempelai</span><br>
                          <strong style="color: #1f2937; font-size: 16px;">${order.groomName} & ${order.brideName}</strong>
                        </td>
                      </tr>
                    </table>
                  </div>
                </td>
              </tr>

              <!-- Steps -->
              <tr>
                <td style="padding: 20px 40px;">
                  <h3 style="color: #1f2937; margin: 0 0 16px; font-size: 18px;">🚀 Langkah Selanjutnya:</h3>
                  
                  <div style="background: #fef3c7; border-radius: 12px; padding: 16px; margin-bottom: 12px; border-left: 4px solid #f59e0b;">
                    <strong style="color: #92400e;">1. Customize Undangan</strong>
                    <p style="color: #78350f; margin: 8px 0 0; font-size: 14px;">Edit nama, tanggal, lokasi, upload foto, dan lainnya di dashboard</p>
                  </div>
                  
                  <div style="background: #dbeafe; border-radius: 12px; padding: 16px; margin-bottom: 12px; border-left: 4px solid #3b82f6;">
                    <strong style="color: #1e40af;">2. Tambah Daftar Tamu</strong>
                    <p style="color: #1e3a8a; margin: 8px 0 0; font-size: 14px;">Input nama tamu dan dapatkan link personal untuk setiap tamu</p>
                  </div>
                  
                  <div style="background: #d1fae5; border-radius: 12px; padding: 16px; border-left: 4px solid #10b981;">
                    <strong style="color: #065f46;">3. Bagikan Undangan</strong>
                    <p style="color: #064e3b; margin: 8px 0 0; font-size: 14px;">Kirim link undangan ke tamu via WhatsApp atau scan QR Code</p>
                  </div>
                </td>
              </tr>

              <!-- CTA Button -->
              <tr>
                <td style="padding: 20px 40px;">
                  <a href="${dashboardUrl}" style="display: block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 18px 32px; border-radius: 12px; text-align: center; font-weight: bold; font-size: 18px;">
                    ✨ Buka Dashboard
                  </a>
                </td>
              </tr>

              <!-- Invitation Link -->
              <tr>
                <td style="padding: 20px 40px;">
                  <div style="background: #f0fdf4; border-radius: 12px; padding: 20px; border: 2px dashed #22c55e; text-align: center;">
                    <p style="color: #166534; margin: 0 0 12px; font-size: 14px;">🔗 Link Undangan Anda:</p>
                    <a href="${invitationUrl}" style="color: #15803d; font-weight: bold; word-break: break-all; font-size: 16px;">${invitationUrl}</a>
                  </div>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background: #1f2937; padding: 30px 40px; text-align: center;">
                  <p style="color: #9ca3af; margin: 0 0 10px; font-size: 14px;">Butuh bantuan? Hubungi kami di</p>
                  <a href="https://wa.me/6281234567890" style="color: #22c55e; font-weight: bold; text-decoration: none; font-size: 16px;">💬 WhatsApp Support</a>
                  <p style="color: #6b7280; margin: 20px 0 0; font-size: 12px;">© 2024 Webru - Undangan Digital Premium</p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};

// Generate reminder email
const generateReminderEmail = (order, daysLeft) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Reminder - Webru</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden;">
              <tr>
                <td style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 30px; text-align: center;">
                  <h1 style="color: #ffffff; margin: 0;">⏰ Pengingat Undangan</h1>
                </td>
              </tr>
              <tr>
                <td style="padding: 40px; text-align: center;">
                  <h2 style="color: #1f2937;">Halo ${order.customerName}!</h2>
                  <p style="color: #6b7280; font-size: 18px;">Acara pernikahan <strong>${order.groomName} & ${order.brideName}</strong> tinggal <strong style="color: #f59e0b;">${daysLeft} hari lagi!</strong></p>
                  <p style="color: #6b7280;">Pastikan semua tamu sudah menerima undangan dan sudah konfirmasi kehadiran.</p>
                  <a href="${process.env.NEXT_PUBLIC_BASE_URL}/dashboard" style="display: inline-block; background: #667eea; color: #fff; padding: 14px 28px; border-radius: 8px; text-decoration: none; margin-top: 20px;">Cek Dashboard →</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};

// Send order confirmation email
export async function sendOrderConfirmationEmail(order) {
  const apiKey = process.env.RESEND_API_KEY;
  
  if (!apiKey || apiKey.includes('xxxxx')) {
    console.log('📧 [DEMO] Would send email to:', order.customerEmail);
    console.log('📧 [DEMO] Order:', order.orderNumber);
    return { success: true, demo: true };
  }

  try {
    const client = getResendClient();
    if (!client) {
      console.log('📧 [DEMO] Resend client not initialized');
      return { success: true, demo: true };
    }
    const { data, error } = await client.emails.send({
      from: 'Webru <noreply@webru.id>',
      to: [order.customerEmail],
      subject: `🎉 Pembayaran Berhasil - ${order.orderNumber}`,
      html: generateOrderConfirmationEmail(order),
    });

    if (error) {
      console.error('Email send error:', error);
      return { success: false, error };
    }

    console.log('✅ Email sent successfully:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Email service error:', error);
    return { success: false, error };
  }
}

// Send reminder email
export async function sendReminderEmail(order, daysLeft) {
  const apiKey = process.env.RESEND_API_KEY;
  
  if (!apiKey || apiKey.includes('xxxxx')) {
    console.log('📧 [DEMO] Would send reminder to:', order.customerEmail);
    return { success: true, demo: true };
  }

  try {
    const client = getResendClient();
    if (!client) {
      console.log('📧 [DEMO] Resend client not initialized');
      return { success: true, demo: true };
    }
    const { data, error } = await client.emails.send({
      from: 'Webru <noreply@webru.id>',
      to: [order.customerEmail],
      subject: `⏰ Pengingat: ${daysLeft} hari lagi - ${order.groomName} & ${order.brideName}`,
      html: generateReminderEmail(order, daysLeft),
    });

    if (error) {
      console.error('Reminder email error:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Reminder email service error:', error);
    return { success: false, error };
  }
}

// Send invitation to guest via email
export async function sendGuestInvitationEmail(guest, invitation) {
  const apiKey = process.env.RESEND_API_KEY;
  const invitationUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/undangan/${invitation.slug}?to=${encodeURIComponent(guest.name)}`;
  
  if (!apiKey || apiKey.includes('xxxxx') || !guest.email) {
    console.log('📧 [DEMO] Would send guest invitation to:', guest.email || guest.name);
    return { success: true, demo: true };
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>Undangan Pernikahan</title></head>
    <body style="margin: 0; padding: 40px; font-family: 'Segoe UI', sans-serif; background: #f4f4f4;">
      <table width="600" align="center" style="background: #fff; border-radius: 16px; overflow: hidden;">
        <tr>
          <td style="background: linear-gradient(135deg, #667eea, #764ba2); padding: 40px; text-align: center;">
            <h1 style="color: #fff; margin: 0;">💒 Undangan Pernikahan</h1>
          </td>
        </tr>
        <tr>
          <td style="padding: 40px; text-align: center;">
            <p style="color: #6b7280; font-size: 16px;">Kepada Yth.</p>
            <h2 style="color: #1f2937; margin: 10px 0 30px;">${guest.name}</h2>
            <p style="color: #6b7280; font-size: 18px;">Anda diundang ke pernikahan</p>
            <h1 style="color: #667eea; margin: 20px 0;">${invitation.groomNickname} & ${invitation.brideNickname}</h1>
            <a href="${invitationUrl}" style="display: inline-block; background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; padding: 16px 32px; border-radius: 12px; text-decoration: none; font-size: 18px; margin-top: 20px;">💌 Buka Undangan</a>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  try {
    const client = getResendClient();
    if (!client) {
      console.log('📧 [DEMO] Resend client not initialized');
      return { success: true, demo: true };
    }
    const { data, error } = await client.emails.send({
      from: 'Webru <noreply@webru.id>',
      to: [guest.email],
      subject: `💒 Undangan Pernikahan ${invitation.groomNickname} & ${invitation.brideNickname}`,
      html,
    });

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Guest invitation email error:', error);
    return { success: false, error };
  }
}

export default {
  sendOrderConfirmationEmail,
  sendReminderEmail,
  sendGuestInvitationEmail,
};
