// In-memory letter store (mocked for AI Studio container runtime — letters reset on server restart).
// For persistent storage in production, swap in MongoDB or Firestore.
export function memoryStore() {
  const map = new Map();
  return {
    create: async (doc) => { map.set(doc._id, doc); },
    get: async (id) => map.get(id) || null,
    update: async (id, patch) => {
      const existing = map.get(id);
      if (existing) map.set(id, { ...existing, ...patch });
    },
    remove: async (id) => { map.delete(id); },
    close: async () => {},
  };
}
