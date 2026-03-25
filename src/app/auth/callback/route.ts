import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/libs/supabase/server';
import { createServiceClient } from '@/libs/supabase/server';

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Sync authenticated user to public.users table
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const adminClient = createServiceClient();
          const googleId = user.user_metadata?.sub as string | undefined
            ?? user.identities?.[0]?.id
            ?? user.id;
          const email = user.email ?? '';
          const name = (user.user_metadata?.full_name as string | undefined)
            ?? (user.user_metadata?.name as string | undefined)
            ?? email.split('@')[0];
          const avatarUrl = (user.user_metadata?.avatar_url as string | undefined) ?? null;

          await adminClient
            .from('users')
            .upsert(
              {
                google_id: googleId,
                email,
                name,
                avatar_url: avatarUrl,
              },
              { onConflict: 'email' },
            );
        }
      } catch (syncError) {
        // Non-fatal: user can still proceed, sync will retry on next login
        console.error('[auth-callback] Failed to sync user:', syncError);
      }

      return NextResponse.redirect(`${origin}/`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_failed`);
}
