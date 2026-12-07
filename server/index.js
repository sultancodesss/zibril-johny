import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load settings from the .env file in the project folder (simple KEY=VALUE lines).
try {
  const envText = fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8');
  for (const line of envText.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !line.trim().startsWith('#') && process.env[m[1]] === undefined) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
} catch { /* no .env file */ }
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DB = path.join(DATA_DIR, 'media.json');
const PASSWORD = process.env.ADMIN_PASSWORD || '';
if (!PASSWORD || PASSWORD === 'change-this-password') {
  console.error('\nERROR: Set your own password first.\nOpen the .env file in the project folder and change the ADMIN_PASSWORD line.\n');
  process.exit(1);
}
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
if (!fs.existsSync(DB)) fs.writeFileSync(DB, '[]');

const readDb = () => {
  try {
    const data = JSON.parse(fs.readFileSync(DB, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};
const writeDb = (x) => fs.writeFileSync(DB, JSON.stringify(x, null, 2));

const AUDIO = ['.mp3', '.m4a', '.wav', '.aac', '.ogg', '.flac'];
const VIDEO = ['.mp4', '.mov', '.webm', '.mkv', '.m4v', '.3gp'];
const kindOf = (f) => {
  const e = path.extname(f.originalname).toLowerCase();
  const mime = f.mimetype || '';
  if (mime.startsWith('video/') || VIDEO.includes(e)) return 'video';
  if (mime.startsWith('audio/') || AUDIO.includes(e)) return 'audio';
  return null;
};
const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (_, file, cb) => cb(null, crypto.randomUUID() + path.extname(file.originalname).toLowerCase()),
});
const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 },
  fileFilter: (_, file, cb) =>
    cb(null, kindOf(file) !== null),
});

const auth = (req, res, next) =>
  req.get('x-admin-password') === PASSWORD ? next() : res.status(401).json({ error: 'Wrong password' });

const app = express();
app.use('/uploads', express.static(UPLOAD_DIR));
app.get('/api/media', (_, res) => res.json(readDb()));
app.post('/api/login', auth, (_, res) => res.json({ ok: true }));
app.post('/api/upload', auth, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Only audio or video files allowed' });
  const item = {
    id: path.parse(req.file.filename).name,
    type: kindOf(req.file),
    title: (req.body.title || req.file.originalname).slice(0, 120),
    url: '/uploads/' + req.file.filename,
    file: req.file.filename,
    createdAt: new Date().toISOString(),
  };
  const db = readDb(); db.unshift(item); writeDb(db);
  res.json(item);
});
app.delete('/api/media/:id', auth, (req, res) => {
  const db = readDb();
  const it = db.find((x) => x.id === req.params.id);
  if (!it) return res.status(404).json({ error: 'Not found' });
  fs.rm(path.join(UPLOAD_DIR, path.basename(it.file)), { force: true }, () => {});
  writeDb(db.filter((x) => x.id !== it.id));
  res.json({ ok: true });
});
app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found' }));
app.use((err, _req, res, _next) => res.status(err.status || 400).json({ error: err.message }));

const dist = path.join(__dirname, '..', 'dist');
const indexHtml = path.join(dist, 'index.html');
app.use(express.static(dist));
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  if (!fs.existsSync(indexHtml)) {
    return res.status(503).send('Frontend build not found. Run "npm run build" first.');
  }
  return res.sendFile(indexHtml);
});
const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log('Server running. Open http://localhost:' + port));
