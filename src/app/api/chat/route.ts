import {NextResponse} from 'next/server';

// This route is deprecated and should not be used.
// It is kept here to prevent build errors from stale references.
// It will be removed in a future update.

export const runtime = 'nodejs';

export async function POST(_req: Request) {
  return NextResponse.json(
    {
      error: 'This API endpoint is deprecated. Please use /api/flow/chat instead.',
    },
    {status: 410} // 410 Gone
  );
}
