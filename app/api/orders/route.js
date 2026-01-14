import { NextResponse } from 'next/server';
import { createServerClient } from '@/app/lib/supabase';

// GET - Fetch orders by token or all (admin)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');
    const isAdmin = searchParams.get('admin') === 'true';

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();
      
      let query = supabase
        .from('orders')
        .select(`
          *,
          invitations (
            id,
            slug,
            is_published,
            views_count
          )
        `)
        .order('created_at', { ascending: false });

      // Filter by access token for customer dashboard
      if (token && !isAdmin) {
        query = query.eq('access_token', token);
      }

      const { data: orders, error } = await query;

      if (error) {
        console.error('Fetch orders error:', error);
        return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
      }

      return NextResponse.json({ orders });
    } else {
      // Demo mode
      let orders = global.orders || [];

      if (token && !isAdmin) {
        orders = orders.filter(o => o.access_token === token);
      }

      // Add mock invitation data
      orders = orders.map(order => ({
        ...order,
        invitations: global.invitations?.filter(inv => inv.order_id === order.id) || []
      }));

      // If no orders, return demo data
      if (orders.length === 0 && isAdmin) {
        orders = [
          {
            id: '1',
            order_number: 'WED-202412-ABC123',
            customer_name: 'Budi Santoso',
            customer_email: 'budi@example.com',
            customer_phone: '081234567890',
            template_slug: 'sea-adventure',
            template_name: 'Sea Adventure',
            groom_name: 'Budi Santoso',
            bride_name: 'Ani Wijaya',
            amount: 349000,
            payment_status: 'paid',
            created_at: '2024-12-21T10:00:00Z',
            paid_at: '2024-12-21T10:05:00Z',
            invitations: [{ id: '1', slug: 'budi-ani-x7k9', is_published: true }]
          },
          {
            id: '2',
            order_number: 'WED-202412-DEF456',
            customer_name: 'Ahmad Yusuf',
            customer_email: 'ahmad@example.com',
            customer_phone: '081234567891',
            template_slug: 'neubrutalism-pop',
            template_name: 'Neubrutalism Pop',
            groom_name: 'Ahmad Yusuf',
            bride_name: 'Siti Rahayu',
            amount: 299000,
            payment_status: 'pending',
            created_at: '2024-12-21T11:00:00Z',
            invitations: []
          }
        ];
      }

      return NextResponse.json({ orders });
    }
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json({ error: 'Failed to get orders' }, { status: 500 });
  }
}
