import { NextResponse } from 'next/server';
import { createServerClient } from '@/app/lib/supabase';

// GET - Fetch invitation by slug or order_id
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');
    const orderId = searchParams.get('orderId');
    const token = searchParams.get('token');

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();
      let query = supabase.from('invitations').select('*');

      if (slug) {
        query = query.eq('slug', slug);
      } else if (orderId) {
        query = query.eq('order_id', orderId);
      } else {
        return NextResponse.json({ error: 'Missing slug or orderId' }, { status: 400 });
      }

      const { data: invitation, error } = await query.single();

      if (error || !invitation) {
        return NextResponse.json({ error: 'Invitation not found' }, { status: 404 });
      }

      // Increment view count if public access
      if (slug && !token) {
        await supabase.rpc('increment_view_count', { invitation_slug: slug });
      }

      return NextResponse.json({ invitation });
    } else {
      // Demo mode - use in-memory data
      const invitation = global.invitations?.find(inv => 
        inv.slug === slug || inv.order_id === orderId
      );

      if (!invitation) {
        // Return mock data for demo
        return NextResponse.json({
          invitation: {
            id: '1',
            slug: slug || 'demo',
            template_slug: 'sea-adventure',
            groom_name: 'Budi Santoso',
            groom_nickname: 'Budi',
            groom_father: 'Bapak Santoso',
            groom_mother: 'Ibu Santoso',
            groom_child: 'Putra pertama dari',
            bride_name: 'Ani Wijaya',
            bride_nickname: 'Ani',
            bride_father: 'Bapak Wijaya',
            bride_mother: 'Ibu Wijaya',
            bride_child: 'Putri kedua dari',
            akad_date: '2025-02-14',
            akad_time: '08:00',
            akad_venue: 'Masjid Al-Ikhlas',
            akad_address: 'Jl. Contoh No. 123, Jakarta Selatan',
            reception_date: '2025-02-14',
            reception_time: '11:00',
            reception_venue: 'Ballroom Grand Hotel',
            reception_address: 'Jl. Contoh No. 456, Jakarta Selatan',
            love_story: [
              { year: '2020', title: 'Pertama Bertemu', description: 'Kami pertama kali bertemu di sebuah acara kampus.' },
              { year: '2022', title: 'Mulai Pacaran', description: 'Setelah setahun berteman, kami memutuskan untuk menjalin hubungan.' },
              { year: '2024', title: 'Lamaran', description: 'Di momen yang tak terlupakan, kami memutuskan untuk menikah.' }
            ],
            gallery: [],
            gift_bank_name: 'BCA',
            gift_bank_account: '1234567890',
            gift_bank_holder: 'Budi Santoso',
            is_published: true
          }
        });
      }

      return NextResponse.json({ invitation });
    }
  } catch (error) {
    console.error('Get invitation error:', error);
    return NextResponse.json({ error: 'Failed to get invitation' }, { status: 500 });
  }
}

// PUT - Update invitation
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, token, ...updateData } = body;

    if (!id) {
      return NextResponse.json({ error: 'Missing invitation id' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();

      // Verify access token if provided
      if (token) {
        const { data: order } = await supabase
          .from('orders')
          .select('id')
          .eq('access_token', token)
          .single();

        if (!order) {
          return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
      }

      // Update invitation
      const { data: invitation, error } = await supabase
        .from('invitations')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Update invitation error:', error);
        return NextResponse.json({ error: 'Failed to update invitation' }, { status: 500 });
      }

      return NextResponse.json({ success: true, invitation });
    } else {
      // Demo mode
      const index = global.invitations?.findIndex(inv => inv.id === id);
      if (index !== -1 && index !== undefined) {
        global.invitations[index] = { ...global.invitations[index], ...updateData };
        return NextResponse.json({ success: true, invitation: global.invitations[index] });
      }
      return NextResponse.json({ error: 'Invitation not found' }, { status: 404 });
    }
  } catch (error) {
    console.error('Update invitation error:', error);
    return NextResponse.json({ error: 'Failed to update invitation' }, { status: 500 });
  }
}
