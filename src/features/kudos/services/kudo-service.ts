import type { CreateKudoPayload, CreateKudoResponse, Recipient } from '../types';

/** Creates a new Kudo via POST /api/kudos. */
export async function createKudo(payload: CreateKudoPayload): Promise<CreateKudoResponse> {
	const res = await fetch('/api/kudos', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});

	if (!res.ok) {
		const body = (await res.json().catch(() => ({ error: 'Unknown error' }))) as { error?: string };
		throw new Error(body.error ?? `HTTP ${res.status}`);
	}

	return res.json() as Promise<CreateKudoResponse>;
}

/** Searches users by query string via GET /api/users/search. */
export async function searchUsers(query: string): Promise<Recipient[]> {
	const res = await fetch(`/api/users/search?q=${encodeURIComponent(query)}`);

	if (!res.ok) {
		throw new Error(`Search failed: HTTP ${res.status}`);
	}

	const data: Recipient[] = await res.json();
	return data;
}

/** Uploads a single image via POST /api/upload/image. Returns the public URL. */
export async function uploadImage(file: File): Promise<string> {
	const formData = new FormData();
	formData.append('file', file);

	const res = await fetch('/api/upload/image', {
		method: 'POST',
		body: formData,
	});

	if (!res.ok) {
		const body = (await res.json().catch(() => ({ error: 'Upload failed' }))) as { error?: string };
		throw new Error(body.error ?? `HTTP ${res.status}`);
	}

	const data = (await res.json()) as { url: string };
	return data.url;
}
