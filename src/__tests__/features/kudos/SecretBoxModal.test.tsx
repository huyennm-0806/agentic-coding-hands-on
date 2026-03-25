import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock next/image (SSR incompatible in Vitest / happy-dom)
vi.mock('next/image', () => ({
	default: ({ src, alt, fill: _fill, ...rest }: React.ImgHTMLAttributes<HTMLImageElement> & { src: string; fill?: boolean }) => (
		// eslint-disable-next-line @next/next/no-img-element
		<img src={src} alt={alt} {...rest} />
	),
}));

// Mock sonner toast
vi.mock('sonner', () => ({
	toast: Object.assign(vi.fn(), { error: vi.fn() }),
}));

// Mock useI18n
vi.mock('@/libs/i18n', () => ({
	useI18n: () => ({
		t: (key: string) => key,
		locale: 'vi',
		setLocale: vi.fn(),
	}),
}));

import SecretBoxModal from '@/features/kudos/components/SecretBoxModal';
import { toast } from 'sonner';

const defaultProps = {
	unopenedCount: 3,
	onClose: vi.fn(),
	onSuccess: vi.fn(),
};

function renderModal(props = defaultProps) {
	return render(<SecretBoxModal {...props} />);
}

describe('SecretBoxModal — US1: Core open flow', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		global.fetch = vi.fn();
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('renders with count > 0: instruction visible, box button enabled, count shown', () => {
		renderModal();
		expect(screen.getByText('secretBox.modal.instruction')).toBeTruthy();
		const boxBtn = screen.getByRole('button', { name: 'secretBox.modal.openBox' });
		expect(boxBtn).toBeTruthy();
		expect(boxBtn.hasAttribute('disabled')).toBe(false);
		expect(screen.getByText('03')).toBeTruthy();
		expect(screen.getByText('secretBox.modal.countLabel')).toBeTruthy();
	});

	it('calls API and fires onSuccess with result on box click', async () => {
		const mockResult = { icon_name: 'Stay Gold', icon_url: '/badges/stay-gold.png', is_new: true, collected_count: 1, total_types: 6 };
		(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
			ok: true,
			json: async () => mockResult,
		});
		const onSuccess = vi.fn();
		renderModal({ ...defaultProps, onSuccess });

		fireEvent.click(screen.getByRole('button', { name: 'secretBox.modal.openBox' }));

		await waitFor(() => {
			expect(global.fetch).toHaveBeenCalledWith('/api/kudos/secret-box/open', { method: 'POST' });
			expect(onSuccess).toHaveBeenCalledWith(mockResult);
		});
	});

	it('displays the title with aria role dialog', () => {
		renderModal();
		const dialog = screen.getByRole('dialog');
		expect(dialog).toBeTruthy();
		expect(dialog.getAttribute('aria-modal')).toBe('true');
	});
});

describe('SecretBoxModal — US2: Zero box state', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		global.fetch = vi.fn();
	});

	it('hides instruction text when count is 0', () => {
		renderModal({ ...defaultProps, unopenedCount: 0 });
		expect(screen.queryByText('secretBox.modal.instruction')).toBeNull();
	});

	it('disables box button when count is 0', () => {
		renderModal({ ...defaultProps, unopenedCount: 0 });
		const boxBtn = screen.getByRole('button', { name: 'secretBox.modal.openBox' });
		expect(boxBtn.hasAttribute('disabled')).toBe(true);
	});

	it('does not call API when box is clicked with count 0', async () => {
		renderModal({ ...defaultProps, unopenedCount: 0 });
		fireEvent.click(screen.getByRole('button', { name: 'secretBox.modal.openBox' }));
		await new Promise(r => setTimeout(r, 50));
		expect(global.fetch).not.toHaveBeenCalled();
	});

	it('shows zero-padded count "00" when count is 0', () => {
		renderModal({ ...defaultProps, unopenedCount: 0 });
		expect(screen.getByText('00')).toBeTruthy();
	});
});

describe('SecretBoxModal — US3: Close modal', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('calls onClose when X button is clicked', () => {
		const onClose = vi.fn();
		renderModal({ ...defaultProps, onClose });
		fireEvent.click(screen.getByRole('button', { name: 'secretBox.modal.close' }));
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('calls onClose when Escape key is pressed', () => {
		const onClose = vi.fn();
		renderModal({ ...defaultProps, onClose });
		fireEvent.keyDown(document, { key: 'Escape' });
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('calls onClose when clicking the overlay backdrop', () => {
		const onClose = vi.fn();
		const { container } = renderModal({ ...defaultProps, onClose });
		// The outermost fixed overlay div (first child of container)
		const overlay = container.firstChild as HTMLElement;
		fireEvent.click(overlay);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it('does NOT call onClose when clicking inside the modal content', () => {
		const onClose = vi.fn();
		renderModal({ ...defaultProps, onClose });
		fireEvent.click(screen.getByRole('dialog'));
		expect(onClose).not.toHaveBeenCalled();
	});
});

describe('SecretBoxModal — US4: Loading state', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('disables box button while API is pending', async () => {
		let resolvePromise!: (v: unknown) => void;
		(global.fetch as ReturnType<typeof vi.fn>) = vi.fn(() => new Promise(r => { resolvePromise = r; }));
		renderModal();

		const boxBtn = screen.getByRole('button', { name: 'secretBox.modal.openBox' });
		fireEvent.click(boxBtn);

		await waitFor(() => {
			expect(screen.getByRole('button', { name: 'secretBox.modal.openBox' }).hasAttribute('disabled')).toBe(true);
		});

		// Cleanup pending promise
		resolvePromise({ ok: false });
	});

	it('shows toast error and re-enables box on API failure', async () => {
		(global.fetch as ReturnType<typeof vi.fn>) = vi.fn().mockResolvedValueOnce({ ok: false });
		renderModal();

		fireEvent.click(screen.getByRole('button', { name: 'secretBox.modal.openBox' }));

		await waitFor(() => {
			expect(vi.mocked(toast.error)).toHaveBeenCalledWith('secretBox.modal.errorOpen');
		});

		// Box should be re-enabled after error
		await waitFor(() => {
			expect(screen.getByRole('button', { name: 'secretBox.modal.openBox' }).hasAttribute('disabled')).toBe(false);
		});
	});
});
