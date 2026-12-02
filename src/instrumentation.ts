export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { hydrateStoreFromMongo } = await import('@/lib/store');
    await hydrateStoreFromMongo();
  }
}
