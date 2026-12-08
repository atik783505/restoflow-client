import { NextResponse } from 'next/server';
// EdgeStore contract (spec section 5): buckets tenantLogos + staffAvatars.
// Client uploads directly to EdgeStore and sends only the returned URL to Express.
// Stub gracefully when keys are absent — never invent real keys.
export const buckets = ['tenantLogos', 'staffAvatars'] as const;
async function handler(req: Request) {
  if (!process.env.EDGE_STORE_ACCESS_KEY || !process.env.EDGE_STORE_SECRET_KEY) {
    return NextResponse.json(
      { error: 'EdgeStore not configured. Set EDGE_STORE_ACCESS_KEY and EDGE_STORE_SECRET_KEY in .env.local, or paste a logo/avatar URL manually.', buckets },
      { status: 501 }
    );
  }
  try {
    // Dynamic import so the app builds/runs without EdgeStore keys installed/configured.
    const { initEdgeStore } = await import('@edgestore/server');
    const { createEdgeStoreNextHandler } = await import('@edgestore/server/adapters/next/app');
    const es = initEdgeStore.create();
    const router = es.router({
      tenantLogos: es.imageBucket(),
      staffAvatars: es.imageBucket(),
    });
    const h = createEdgeStoreNextHandler({ router });
    return h(req as any);
  } catch (e) {
    return NextResponse.json({ error: 'EdgeStore handler failed to initialise', buckets }, { status: 500 });
  }
}
export { handler as GET, handler as POST };
