# 🚀 Deployment Guide - Webru Wedding Invitation Platform

## Prerequisites
- Node.js 18+
- Vercel account (free)
- Supabase account (free)
- Midtrans account (sandbox free)

---

## Step 1: Setup Supabase (Database)

### 1.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Create new project:
   - Name: `webru-database`
   - Database Password: (save this!)
   - Region: Singapore (closest to Indonesia)
4. Wait for project to be created (~2 minutes)

### 1.2 Run Database Schema
1. Go to **SQL Editor** in Supabase dashboard
2. Click "New query"
3. Copy entire contents of `supabase/schema.sql`
4. Paste and click "Run"
5. Should show "Success. No rows returned"

### 1.3 Create Storage Buckets
1. Go to **Storage** in Supabase dashboard
2. Create bucket: `gallery`
   - Public: ✅ Yes
   - Click "Create bucket"
3. Create bucket: `photos`
   - Public: ✅ Yes
4. Create bucket: `music`
   - Public: ✅ Yes

### 1.4 Get API Keys
1. Go to **Settings** > **API**
2. Copy these values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** → `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)

---

## Step 2: Setup Midtrans (Payment Gateway)

### 2.1 Create Midtrans Account
1. Go to [dashboard.midtrans.com](https://dashboard.midtrans.com)
2. Register new account
3. Verify email

### 2.2 Get Sandbox Keys (for testing)
1. Login to Midtrans Dashboard
2. Go to **Settings** > **Access Keys**
3. Copy **Sandbox** keys:
   - **Server Key** → `MIDTRANS_SERVER_KEY`
   - **Client Key** → `MIDTRANS_CLIENT_KEY`

### 2.3 Configure Webhook
1. Go to **Settings** > **Configuration**
2. Set **Payment Notification URL**:
   ```
   https://your-domain.vercel.app/api/payment/webhook
   ```
3. Enable notifications for:
   - ✅ HTTP(S) notification
   - ✅ Pay Account

### 2.4 Test Payment (Sandbox)
Use these test cards:
- **Success**: `4811 1111 1111 1114`
- **CVV**: Any 3 digits
- **Expiry**: Any future date
- **OTP**: `112233`

---

## Step 3: Deploy to Vercel

### 3.1 Install Vercel CLI
```bash
npm install -g vercel
```

### 3.2 Login to Vercel
```bash
vercel login
```

### 3.3 Deploy
```bash
cd /Users/apple/Desktop/app/webru
vercel
```

Follow prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name: **webru** (or your preferred name)
- Directory: **./**
- Override settings? **N**

### 3.4 Set Environment Variables
```bash
# Supabase
vercel env add NEXT_PUBLIC_SUPABASE_URL
# Paste your Supabase URL, press Enter

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
# Paste your anon key, press Enter

vercel env add SUPABASE_SERVICE_ROLE_KEY
# Paste your service role key, press Enter

# Midtrans
vercel env add MIDTRANS_SERVER_KEY
# Paste your server key, press Enter

vercel env add MIDTRANS_CLIENT_KEY
# Paste your client key, press Enter

vercel env add MIDTRANS_IS_PRODUCTION
# Type: false

# App
vercel env add NEXT_PUBLIC_APP_URL
# Type: https://your-project.vercel.app

vercel env add ADMIN_PASSWORD
# Type: your-secure-password
```

### 3.5 Redeploy with Environment Variables
```bash
vercel --prod
```

---

## Step 4: Connect Custom Domain (Optional)

### 4.1 Buy Domain
Recommended registrars:
- [Niagahoster](https://niagahoster.co.id) - Indonesian
- [Namecheap](https://namecheap.com) - International
- [Cloudflare](https://cloudflare.com) - Best for DNS

### 4.2 Add Domain in Vercel
1. Go to Vercel Dashboard > Your Project > **Settings** > **Domains**
2. Add your domain: `undangan.id` (example)
3. Click **Add**

### 4.3 Configure DNS
Add these records at your domain registrar:

**For apex domain (undangan.id):**
| Type | Name | Value |
|------|------|-------|
| A | @ | 76.76.21.21 |

**For www subdomain:**
| Type | Name | Value |
|------|------|-------|
| CNAME | www | cname.vercel-dns.com |

### 4.4 Wait for SSL
- Vercel will automatically provision SSL certificate
- Usually takes 5-10 minutes
- Check status in Vercel dashboard

### 4.5 Update Environment Variables
After domain is connected:
```bash
vercel env rm NEXT_PUBLIC_APP_URL
vercel env add NEXT_PUBLIC_APP_URL
# Type: https://undangan.id
vercel --prod
```

### 4.6 Update Midtrans Webhook
Go to Midtrans Dashboard and update webhook URL:
```
https://undangan.id/api/payment/webhook
```

---

## 🎉 Deployment Complete!

Your URLs:
- **Website**: https://your-domain.vercel.app (or custom domain)
- **Templates**: https://your-domain/templates
- **Admin**: https://your-domain/admin

---

## Troubleshooting

### "Supabase connection failed"
- Check if environment variables are set correctly
- Verify Supabase URL doesn't have trailing slash

### "Payment gateway not available"
- Check Midtrans keys are correct
- Ensure you're using Sandbox keys for testing

### "Upload failed"
- Check if storage buckets are created
- Verify bucket is set to public

### Need Help?
- Check Vercel logs: `vercel logs`
- Check Supabase logs in dashboard
- Midtrans support: support@midtrans.com

---

## Going to Production

Before going live:
1. Switch Midtrans to Production keys
2. Set `MIDTRANS_IS_PRODUCTION=true`
3. Test all payment flows
4. Set up proper error monitoring (Sentry, etc.)
5. Enable Supabase Rate Limiting
