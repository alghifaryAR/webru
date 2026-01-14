import { NextResponse } from 'next/server';
import { createServerClient } from '@/app/lib/supabase';

// GET - Fetch wishes for an invitation
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const invitationSlug = searchParams.get('slug');
    const invitationId = searchParams.get('invitationId');

    if (!invitationSlug && !invitationId) {
      return NextResponse.json({ error: 'Missing slug or invitationId' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();

      // Get invitation ID if slug provided
      let targetInvitationId = invitationId;
      if (invitationSlug && !invitationId) {
        const { data: invitation } = await supabase
          .from('invitations')
          .select('id')
          .eq('slug', invitationSlug)
          .single();
        
        targetInvitationId = invitation?.id;
      }

      if (!targetInvitationId) {
        return NextResponse.json({ error: 'Invitation not found' }, { status: 404 });
      }

      const { data: wishes, error } = await supabase
        .from('wishes')
        .select('*')
        .eq('invitation_id', targetInvitationId)
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Fetch wishes error:', error);
        return NextResponse.json({ error: 'Failed to fetch wishes' }, { status: 500 });
      }

      return NextResponse.json({ wishes });
    } else {
      // Demo mode
      const wishes = [
        { id: '1', name: 'Ahmad', message: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.', created_at: new Date(Date.now() - 7200000).toISOString() },
        { id: '2', name: 'Siti', message: 'Barakallah! Semoga menjadi pasangan yang langgeng sampai Jannah.', created_at: new Date(Date.now() - 18000000).toISOString() }
      ];
      return NextResponse.json({ wishes });
    }
  } catch (error) {
    console.error('Get wishes error:', error);
    return NextResponse.json({ error: 'Failed to get wishes' }, { status: 500 });
  }
}

// POST - Create a new wish
export async function POST(request) {
  try {
    const body = await request.json();
    const { invitationSlug, name, message, attendance, numGuests } = body;

    if (!invitationSlug || !name || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();

      // Get invitation ID
      const { data: invitation } = await supabase
        .from('invitations')
        .select('id')
        .eq('slug', invitationSlug)
        .single();

      if (!invitation) {
        return NextResponse.json({ error: 'Invitation not found' }, { status: 404 });
      }

      // Create wish
      const { data: wish, error } = await supabase
        .from('wishes')
        .insert({
          invitation_id: invitation.id,
          name,
          message,
          is_approved: true
        })
        .select()
        .single();

      if (error) {
        console.error('Create wish error:', error);
        return NextResponse.json({ error: 'Failed to create wish' }, { status: 500 });
      }

      // Update or create guest RSVP
      if (attendance) {
        // Check if guest exists
        const guestSlug = name.toLowerCase().replace(/\s+/g, '-');
        const { data: existingGuest } = await supabase
          .from('guests')
          .select('id')
          .eq('invitation_id', invitation.id)
          .eq('slug', guestSlug)
          .single();

        if (existingGuest) {
          // Update existing guest
          await supabase
            .from('guests')
            .update({
              attendance,
              num_guests: numGuests || 1,
              message,
              responded_at: new Date().toISOString()
            })
            .eq('id', existingGuest.id);
        } else {
          // Create new guest
          await supabase
            .from('guests')
            .insert({
              invitation_id: invitation.id,
              name,
              slug: guestSlug,
              attendance,
              num_guests: numGuests || 1,
              message,
              responded_at: new Date().toISOString()
            });
        }
      }

      return NextResponse.json({ success: true, wish });
    } else {
      // Demo mode
      const wish = {
        id: Date.now().toString(),
        name,
        message,
        created_at: new Date().toISOString()
      };
      return NextResponse.json({ success: true, wish });
    }
  } catch (error) {
    console.error('Create wish error:', error);
    return NextResponse.json({ error: 'Failed to create wish' }, { status: 500 });
  }
}
