import { NextResponse } from 'next/server';
import { createServerClient } from '@/app/lib/supabase';

// GET - Fetch guests by invitation
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const invitationId = searchParams.get('invitationId');
    const orderNumber = searchParams.get('orderNumber');

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();
      
      let query = supabase
        .from('guests')
        .select('*')
        .order('created_at', { ascending: false });

      if (invitationId) {
        query = query.eq('invitation_id', invitationId);
      }

      const { data: guests, error } = await query;

      if (error) {
        console.error('Fetch guests error:', error);
        return NextResponse.json({ error: 'Failed to fetch guests' }, { status: 500 });
      }

      return NextResponse.json({ guests });
    } else {
      // Demo mode - get from localStorage via client
      return NextResponse.json({ guests: [] });
    }
  } catch (error) {
    console.error('Get guests error:', error);
    return NextResponse.json(
      { error: 'Failed to get guests' },
      { status: 500 }
    );
  }
}

// POST - Add new guest
export async function POST(request) {
  try {
    const body = await request.json();
    const { invitationId, orderNumber, name, phone, email, group } = body;

    // Generate unique slug for guest
    const guestSlug = name.toLowerCase().replace(/\s+/g, '-') + '-' + Math.random().toString(36).substring(2, 6);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    const guestData = {
      invitation_id: invitationId,
      name,
      slug: guestSlug,
      phone: phone || '',
      email: email || '',
      group: group || 'Umum',
      attendance: 'pending',
      num_guests: 1,
      created_at: new Date().toISOString()
    };

    if (useDatabase) {
      const supabase = createServerClient();
      
      const { data: guest, error } = await supabase
        .from('guests')
        .insert(guestData)
        .select()
        .single();

      if (error) {
        console.error('Create guest error:', error);
        return NextResponse.json({ error: 'Failed to create guest' }, { status: 500 });
      }

      return NextResponse.json({ guest });
    } else {
      // Demo mode
      return NextResponse.json({ 
        guest: {
          id: crypto.randomUUID(),
          ...guestData
        }
      });
    }
  } catch (error) {
    console.error('Create guest error:', error);
    return NextResponse.json(
      { error: 'Failed to create guest' },
      { status: 500 }
    );
  }
}

// PUT - Update guest (for RSVP)
export async function PUT(request) {
  try {
    const body = await request.json();
    const { guestId, attendance, numGuests, message } = body;

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    const updateData = {
      attendance,
      num_guests: numGuests || 1,
      message: message || '',
      responded_at: new Date().toISOString()
    };

    if (useDatabase) {
      const supabase = createServerClient();
      
      const { data: guest, error } = await supabase
        .from('guests')
        .update(updateData)
        .eq('id', guestId)
        .select()
        .single();

      if (error) {
        console.error('Update guest error:', error);
        return NextResponse.json({ error: 'Failed to update guest' }, { status: 500 });
      }

      return NextResponse.json({ guest });
    } else {
      return NextResponse.json({ 
        guest: { id: guestId, ...updateData },
        message: 'Updated (demo mode)'
      });
    }
  } catch (error) {
    console.error('Update guest error:', error);
    return NextResponse.json(
      { error: 'Failed to update guest' },
      { status: 500 }
    );
  }
}

// DELETE - Remove guest
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const guestId = searchParams.get('id');

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const useDatabase = supabaseUrl && !supabaseUrl.includes('your-project');

    if (useDatabase) {
      const supabase = createServerClient();
      
      const { error } = await supabase
        .from('guests')
        .delete()
        .eq('id', guestId);

      if (error) {
        console.error('Delete guest error:', error);
        return NextResponse.json({ error: 'Failed to delete guest' }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete guest error:', error);
    return NextResponse.json(
      { error: 'Failed to delete guest' },
      { status: 500 }
    );
  }
}
