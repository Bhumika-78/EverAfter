import { createApiApp, attachErrorHandler } from '../server/src/app.js';
import { memoryStore, mongoStore } from '../server/src/store.js';

const hasMongo = Boolean(process.env.MONGODB_URI);
if (!hasMongo) {
  console.warn('No MONGODB_URI: letters are kept in memory and will disappear after cold starts.');
}

const store = hasMongo ? mongoStore(process.env.MONGODB_URI) : memoryStore();

const app = createApiApp(store, {
  aiKey: process.env.ANTHROPIC_API_KEY,
  aiModel: process.env.AI_MODEL,
  trustProxy: true,
});

attachErrorHandler(app);

export default app;
