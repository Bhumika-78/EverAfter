import { createApiApp, attachErrorHandler } from '../server/src/app.js';
import { memoryStore } from '../server/src/store.js';

const store = memoryStore();

const app = createApiApp(store, {
  aiKey: process.env.ANTHROPIC_API_KEY,
  aiModel: process.env.AI_MODEL,
  trustProxy: true,
});

attachErrorHandler(app);

export default app;
