export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { hydrateStoreFromDatabase } = await import('@/lib/store');
    await hydrateStoreFromDatabase();
  }
}
