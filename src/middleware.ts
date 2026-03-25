import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/libs/supabase/middleware';

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;

  // --- Prelaunch gating ---
  const targetRaw = process.env.SAA_EVENT_TARGET_DATETIME ?? '';
  const targetMs = targetRaw ? new Date(targetRaw).getTime() : NaN;

  if (!isNaN(targetMs)) {
    const isPrelaunch = targetMs > Date.now();
    const isExcluded =
      pathname === '/countdown' ||
      pathname === '/login' ||
      pathname.startsWith('/auth/callback') ||
      pathname.startsWith('/api/');

    if (isPrelaunch && !isExcluded) {
      return NextResponse.redirect(new URL('/countdown', request.url));
    }
    if (!isPrelaunch && pathname === '/countdown') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // --- Auth logic ---
  const { supabase, supabaseResponse } = createClient(request);

  // Refresh session — must be done before checking auth state
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect authenticated users away from /login
  if (pathname === '/login' && user) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Redirect unauthenticated users on protected routes
  if ((pathname.startsWith('/dashboard') || pathname.startsWith('/kudos')) && !user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|favicon.svg|auth/callback).*)'],
};
