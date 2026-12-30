import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createApiApp, attachErrorHandler } from './server/src/app.js';
import { memoryStore, mongoStore } from './server/src/store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

async function start() {
  const hasMongo = Boolean(process.env.MONGODB_URI);
  const store = hasMongo ? mongoStore(process.env.MONGODB_URI) : memoryStore();
  if (!hasMongo) console.warn('No MONGODB_URI: letters are kept in memory and lost on restart.');

  const app = createApiApp(store, {
    aiKey: process.env.ANTHROPIC_API_KEY,
    aiModel: process.env.AI_MODEL,
    trustProxy: process.env.TRUST_PROXY ? true : false,
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    const indexPath = path.join(distDir, 'index.html');
    if (fs.existsSync(distDir) && fs.existsSync(indexPath)) {
      const template = fs.readFileSync(indexPath, 'utf8');
      app.use(express.static(distDir, { index: false }));
      app.get(/.*/, (req, res) => {
        const proto = String(req.get('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
        const host = String(req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
        const validHost = /^[a-z0-9.-]+(:\d{1,5})?$/i.test(host);
        if (!validHost) return res.sendFile(indexPath);
        const safeOrigin = `${proto === 'http' ? 'http' : 'https'}://${host}`;
        const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const safePath = esc(String(req.originalUrl || '/').split('#')[0]);
        const html = template
          .replaceAll('content="/og-preview.jpg"', `content="${safeOrigin}/og-preview.jpg"`)
          .replace('</head>', `  <meta property="og:url" content="${safeOrigin}${safePath}" />\n  </head>`);
        return res.type('html').send(html);
      });
    }
  }

  attachErrorHandler(app);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Everafter running on http://0.0.0.0:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start Everafter server:', err);
  process.exit(1);
});
