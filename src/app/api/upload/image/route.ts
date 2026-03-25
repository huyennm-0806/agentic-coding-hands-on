import { NextResponse } from 'next/server';

import { createServiceClient } from '@/libs/supabase/server';
import { imageUploadSchema } from '@/features/kudos/schemas/kudo-schema';

/** POST /api/upload/image — upload a kudo image to Supabase Storage. */
export async function POST(request: Request): Promise<NextResponse> {
	let formData: FormData;
	try {
		formData = await request.formData();
	} catch {
		return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
	}

	const file = formData.get('file');
	if (!(file instanceof File)) {
		return NextResponse.json({ error: 'No file provided' }, { status: 400 });
	}

	// Validate file type and size
	const validation = imageUploadSchema.safeParse({
		type: file.type,
		size: file.size,
	});

	if (!validation.success) {
		return NextResponse.json(
			{ error: validation.error.flatten().fieldErrors },
			{ status: 400 },
		);
	}

	// Generate unique filename
	const ext = file.name.split('.').pop() ?? 'jpg';
	const filename = `${crypto.randomUUID()}.${ext}`;
	const path = `kudos/${filename}`;

	const buffer = await file.arrayBuffer();

	// Use service client for storage operations (bypasses RLS/session issues)
	const adminClient = createServiceClient();

	const { error: uploadError } = await adminClient.storage
		.from('kudo-images')
		.upload(path, buffer, {
			contentType: file.type,
			upsert: false,
		});

	if (uploadError) {
		console.error('[upload-image] Upload failed:', uploadError.message);
		return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
	}

	const { data: publicUrl } = adminClient.storage
		.from('kudo-images')
		.getPublicUrl(path);

	return NextResponse.json({ url: publicUrl.publicUrl }, { status: 201 });
}
