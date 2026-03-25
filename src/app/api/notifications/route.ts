import { NextResponse } from 'next/server';

type NotificationsResponse = {
	unreadCount: number;
};

/** Returns the unread notification count for the current user. */
export async function GET(): Promise<NextResponse<NotificationsResponse>> {
	// TODO: Replace with real Supabase query once notifications table is ready
	const unreadCount = 0;
	return NextResponse.json({ unreadCount });
}
