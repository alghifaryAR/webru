import { NextResponse } from 'next/server';
import { createServerClient } from '@/app/lib/supabase';

// GET - Fetch invitation by slug
export async function GET(request, { params }) {
  try {
    const { slug } = await params;

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();
      
      const { data: invitation, error } = await supabase
        .from('invitations')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error || !invitation) {
        return NextResponse.json({ error: 'Invitation not found' }, { status: 404 });
      }

      // Increment views count
      await supabase
        .from('invitations')
        .update({ views_count: (invitation.views_count || 0) + 1 })
        .eq('id', invitation.id);

      return NextResponse.json({ invitation });
    } else {
      // Demo mode - check localStorage via client or return mock
      const demoInvitation = {
        id: '1',
        slug: slug,
        templateSlug: 'elegant-floral',
        groomName: 'Budi Santoso',
        groomNickname: 'Budi',
        groomFather: 'Bapak Santoso',
        groomMother: 'Ibu Santoso',
        groomPhoto: '',
        groomChild: 'Putra pertama dari',
        brideName: 'Ani Wijaya',
        brideNickname: 'Ani',
        brideFather: 'Bapak Wijaya',
        brideMother: 'Ibu Wijaya',
        bridePhoto: '',
        brideChild: 'Putri kedua dari',
        akadDate: '2025-02-14',
        akadTime: '08:00',
        akadVenue: 'Masjid Al-Ikhlas',
        akadAddress: 'Jl. Contoh No. 123, Jakarta Selatan',
        akadMapsUrl: 'https://maps.google.com',
        receptionDate: '2025-02-14',
        receptionTime: '11:00',
        receptionVenue: 'Ballroom Grand Hotel',
        receptionAddress: 'Jl. Contoh No. 456, Jakarta Selatan',
        receptionMapsUrl: 'https://maps.google.com',
        gallery: [],
        loveStory: [
          { year: '2020', title: 'Pertama Bertemu', description: 'Kami pertama kali bertemu di sebuah acara kampus.' },
          { year: '2021', title: 'Mulai Pacaran', description: 'Setelah setahun berteman, kami memutuskan untuk menjalin hubungan.' },
          { year: '2024', title: 'Lamaran', description: 'Di momen yang tak terlupakan, kami memutuskan untuk menikah.' }
        ],
        giftBankName: 'BCA',
        giftBankAccount: '1234567890',
        giftBankHolder: 'Budi Santoso',
        giftEwallet: '081234567890',
        giftEwalletName: 'GoPay',
        musicUrl: '',
        isPublished: true,
        viewsCount: 0
      };

      return NextResponse.json({ invitation: demoInvitation });
    }
  } catch (error) {
    console.error('Get invitation error:', error);
    return NextResponse.json(
      { error: 'Failed to get invitation' },
      { status: 500 }
    );
  }
}

// PUT - Update invitation
export async function PUT(request, { params }) {
  try {
    const { slug } = await params;
    const body = await request.json();

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();
      
      const { data: invitation, error } = await supabase
        .from('invitations')
        .update({
          ...body,
          updated_at: new Date().toISOString()
        })
        .eq('slug', slug)
        .select()
        .single();

      if (error) {
        console.error('Update invitation error:', error);
        return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
      }

      return NextResponse.json({ invitation });
    } else {
      // Demo mode - just return success
      return NextResponse.json({ 
        invitation: { ...body, slug },
        message: 'Updated (demo mode)'
      });
    }
  } catch (error) {
    console.error('Update invitation error:', error);
    return NextResponse.json(
      { error: 'Failed to update invitation' },
      { status: 500 }
    );
  }
}
