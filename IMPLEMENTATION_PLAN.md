# Webru - Wedding Invitation Platform

## 🎯 Business Model
- Customer memilih template → Bayar → Customize → Share undangan

## 📁 Project Structure

```
app/
├── (public)/                 # Public pages
│   ├── templates/           # Browse templates
│   ├── checkout/[slug]/     # Checkout & payment
│   └── undangan/[slug]/     # Live invitation (shareable)
│
├── (customer)/              # Customer area (after purchase)
│   └── dashboard/
│       ├── page.js          # My orders list
│       └── [orderId]/       # Edit specific invitation
│           ├── page.js      # Main editor
│           ├── couple/      # Edit couple info
│           ├── event/       # Edit event details
│           ├── gallery/     # Manage photos
│           ├── guests/      # Manage guest list & RSVP
│           └── preview/     # Preview invitation
│
├── (admin)/                 # Admin area
│   └── admin/
│       ├── page.js          # Dashboard overview
│       ├── orders/          # View all orders
│       └── settings/        # Site settings
│
├── api/
│   ├── payment/
│   │   ├── create/route.js  # Create Midtrans transaction
│   │   └── webhook/route.js # Handle payment notification
│   ├── orders/route.js      # CRUD orders
│   ├── invitations/route.js # CRUD invitations
│   └── upload/route.js      # Upload photos
│
└── lib/
    ├── supabase.js          # Supabase client
    ├── midtrans.js          # Midtrans client
    └── templates.js         # Template definitions
```

## 🗄️ Database Schema (Supabase)

### Table: orders
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| order_number | text | Human readable (WED-2024-001) |
| customer_name | text | Customer name |
| customer_email | text | Customer email |
| customer_phone | text | Customer WhatsApp |
| template_slug | text | Selected template |
| amount | integer | Price in IDR |
| payment_status | text | pending/paid/expired |
| payment_id | text | Midtrans transaction ID |
| access_token | text | Unique token for dashboard access |
| created_at | timestamp | Order date |
| paid_at | timestamp | Payment date |

### Table: invitations
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| order_id | uuid | Foreign key to orders |
| slug | text | URL slug (unique) |
| groom_name | text | Groom's full name |
| groom_nickname | text | Groom's nickname |
| groom_father | text | Groom's father name |
| groom_mother | text | Groom's mother name |
| groom_photo | text | Groom's photo URL |
| bride_name | text | Bride's full name |
| bride_nickname | text | Bride's nickname |
| bride_father | text | Bride's father name |
| bride_mother | text | Bride's mother name |
| bride_photo | text | Bride's photo URL |
| akad_date | timestamp | Akad date & time |
| akad_venue | text | Akad venue name |
| akad_address | text | Akad address |
| akad_maps_url | text | Google Maps link |
| reception_date | timestamp | Reception date & time |
| reception_venue | text | Reception venue name |
| reception_address | text | Reception address |
| reception_maps_url | text | Google Maps link |
| gallery | jsonb | Array of photo URLs |
| love_story | jsonb | Array of story items |
| gift_bank_name | text | Bank name |
| gift_bank_account | text | Account number |
| gift_bank_holder | text | Account holder |
| gift_ewallet | text | E-wallet number |
| music_url | text | Background music |
| is_published | boolean | Is live |
| created_at | timestamp | Created date |
| updated_at | timestamp | Last update |

### Table: guests
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| invitation_id | uuid | Foreign key |
| name | text | Guest name |
| slug | text | Unique slug for personalized link |
| phone | text | WhatsApp number |
| attendance | text | pending/attending/not_attending |
| num_guests | integer | Number of guests |
| message | text | Guest wishes |
| sent_at | timestamp | When invitation was sent |
| opened_at | timestamp | When invitation was opened |
| responded_at | timestamp | When RSVP submitted |

## 🔐 Authentication Flow
- Customer: Token-based (no password, link-based access)
- Admin: Simple password protection

## 💳 Payment Flow
1. Customer clicks "Beli Sekarang" on template
2. Fill checkout form (name, email, phone)
3. Midtrans Snap popup appears
4. Customer pays via any method
5. Webhook confirms payment
6. Customer receives WhatsApp/email with dashboard link
7. Customer can now customize their invitation

## 🚀 MVP Features (Phase 1)
- [x] Template gallery
- [x] Checkout page with Midtrans
- [x] Customer dashboard (edit invitation)
- [x] Live invitation page (dynamic)
- [x] Guest management & RSVP
- [x] Admin dashboard (view orders)
- [x] Email notifications (Resend)
- [x] QR Code generation
- [x] Share system (WhatsApp, Telegram)
- [x] Personal link per guest

## 📱 Customer Dashboard Features
1. **Couple Info** - Edit names, photos, parents ✅
2. **Event Details** - Date, time, venue, maps ✅
3. **Gallery** - Upload/manage photos ✅
4. **Guest List** - Add guests, send invitations ✅
5. **RSVP Tracker** - See who's coming ✅
6. **Gift Info** - Bank/e-wallet details ✅
7. **Preview** - See live preview ✅
8. **Share** - Get shareable links, QR code ✅

## 🔗 URL Structure
- Template preview: `/preview/[template-slug]`
- Checkout: `/checkout/[template-slug]`
- Customer dashboard: `/dashboard?token=xxx`
- Live invitation: `/undangan/[invitation-slug]`
- Personalized: `/undangan/[invitation-slug]?to=Guest+Name`
