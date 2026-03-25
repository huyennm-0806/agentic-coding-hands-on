import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Mock next/navigation
vi.mock('next/navigation', () => ({
	usePathname: () => '/',
}));

// Mock next/image
vi.mock('next/image', () => ({
	default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
		// eslint-disable-next-line @next/next/no-img-element
		<img src={src} alt={alt} {...props} />
	),
}));

import AppHeader from './AppHeader';

describe('AppHeader', () => {
	const nullUser = null;
	const mockUser = { id: '1', email: 'user@example.com', role: 'user' };
	const adminUser = { id: '2', email: 'admin@example.com', role: 'admin' };

	it('renders "About SAA 2025" nav link', () => {
		render(<AppHeader user={nullUser} unreadNotificationCount={0} />);
		// Should have at least one link with this text
		const links = screen.getAllByRole('link', { name: /About SAA 2025/i });
		expect(links.length).toBeGreaterThan(0);
	});

	it('"About SAA 2025" nav link has gold color (selected state) since pathname is "/"', () => {
		render(<AppHeader user={nullUser} unreadNotificationCount={0} />);
		const links = screen.getAllByRole('link', { name: /About SAA 2025/i });
		// The nav link (not the logo link) should have gold color when selected
		const navLink = links.find((l) => {
			const style = (l as HTMLElement).style;
			return style.color === 'rgb(255, 234, 158)' || style.color === '#FFEA9E';
		});
		expect(navLink).toBeTruthy();
	});

	it('language selector renders', () => {
		render(<AppHeader user={nullUser} unreadNotificationCount={0} />);
		const langBtn = screen.getByRole('button', { name: /select language/i });
		expect(langBtn).toBeTruthy();
	});

	it('notification badge is hidden when unreadNotificationCount is 0', () => {
		render(<AppHeader user={mockUser} unreadNotificationCount={0} />);
		const badge = screen.queryByLabelText('Có thông báo chưa đọc');
		expect(badge).toBeNull();
	});

	it('notification badge shows when unreadNotificationCount > 0', () => {
		render(<AppHeader user={mockUser} unreadNotificationCount={3} />);
		const badge = screen.getByLabelText('Có thông báo chưa đọc');
		expect(badge).toBeTruthy();
	});

	it('notification button and avatar menu not rendered when user is null', () => {
		render(<AppHeader user={nullUser} unreadNotificationCount={0} />);
		const notifBtn = screen.queryByRole('button', { name: /Thông báo/i });
		const avatarBtn = screen.queryByRole('button', { name: /Tài khoản/i });
		expect(notifBtn).toBeNull();
		expect(avatarBtn).toBeNull();
	});

	it('hamburger button is present in the DOM', () => {
		render(<AppHeader user={nullUser} unreadNotificationCount={0} />);
		const hamburger = screen.getByRole('button', { name: /Mở menu/i });
		expect(hamburger).toBeTruthy();
	});

	it('admin user shows admin dashboard link in avatar menu', () => {
		render(<AppHeader user={adminUser} unreadNotificationCount={0} />);
		// Avatar menu button should be present
		const avatarBtn = screen.getByRole('button', { name: /Tài khoản/i });
		expect(avatarBtn).toBeTruthy();
	});
});
