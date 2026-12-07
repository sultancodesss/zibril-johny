import express from 'express';
import multer from 'multer';
import { MongoClient, GridFSBucket } from 'mongodb';
import fs from 'fs';
import os from 'os';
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

const PASSWORD = process.env.ADMIN_PASSWORD || '';
if (!PASSWORD || PASSWORD === 'change-this-password') {
  console.error('\nERROR: Set your own password first.\nOpen the .env file in the project folder and change the ADMIN_PASSWORD line.\n');
  process.exit(1);
}

const MONGODB_URI = process.env.MONGODB_URI || '';
const MONGODB_DB = process.env.MONGODB_DB || '';
const useMongo = Boolean(MONGODB_URI);

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const UPLOAD_DIR = useMongo ? path.join(os.tmpdir(), 'zibril-uploads') : path.join(DATA_DIR, 'uploads');
const DB = path.join(DATA_DIR, 'media.json');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });
if (!useMongo && !fs.existsSync(DB)) fs.writeFileSync(DB, '[]');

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
const MIME_BY_EXT = {
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.wav': 'audio/wav',
  '.aac': 'audio/aac',
  '.ogg': 'audio/ogg',
  '.flac': 'audio/flac',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.mkv': 'video/x-matroska',
  '.m4v': 'video/x-m4v',
  '.3gp': 'video/3gpp',
};
const guessMime = (filename) => MIME_BY_EXT[path.extname(filename).toLowerCase()] || 'application/octet-stream';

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
  fileFilter: (_, file, cb) => cb(null, kindOf(file) !== null),
});

const auth = (req, res, next) =>
  req.get('x-admin-password') === PASSWORD ? next() : res.status(401).json({ error: 'Wrong password' });

let mediaCol = null;
let bucket = null;

if (useMongo) {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  const defaultDb = client.db();
  const db = MONGODB_DB
    ? client.db(MONGODB_DB)
    : defaultDb.databaseName === 'test'
      ? client.db('zibril_portfolio')
      : defaultDb;
  mediaCol = db.collection('media');
  bucket = new GridFSBucket(db, { bucketName: 'uploads' });
  await mediaCol.createIndex({ createdAt: -1 });
  console.log(`Connected to MongoDB Atlas (db: ${db.databaseName})`);
}

const app = express();

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, storage: useMongo ? 'mongodb' : 'local' });
});

if (useMongo) {
  app.get('/uploads/:filename', async (req, res) => {
    const filename = path.basename(req.params.filename);
    const fileDoc = await bucket.find({ filename }).limit(1).next();
    if (!fileDoc) return res.status(404).end();

    const total = fileDoc.length;
    const contentType = fileDoc.metadata?.contentType || guessMime(filename);
    const range = req.headers.range;

    if (range) {
      const m = range.match(/bytes=(\d+)-(\d*)/);
      if (!m) {
        res.status(416).set('Content-Range', `bytes */${total}`).end();
        return;
      }
      const start = Number(m[1]);
      const end = m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
      if (start >= total || start > end) {
        res.status(416).set('Content-Range', `bytes */${total}`).end();
        return;
      }
      res.status(206).set({
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': String(end - start + 1),
        'Content-Type': contentType,
      });
      bucket.openDownloadStream(fileDoc._id, { start, end: end + 1 }).pipe(res);
      return;
    }

    res.set({
      'Accept-Ranges': 'bytes',
      'Content-Length': String(total),
      'Content-Type': contentType,
    });
    bucket.openDownloadStream(fileDoc._id).pipe(res);
  });
} else {
  app.use('/uploads', express.static(UPLOAD_DIR));
}

app.get('/api/media', async (_req, res) => {
  if (useMongo) {
    const items = await mediaCol
      .find({}, { projection: { _id: 0, gridFsId: 0 } })
      .sort({ createdAt: -1 })
      .toArray();
    return res.json(items);
  }
  return res.json(readDb());
});

app.post('/api/login', auth, (_req, res) => res.json({ ok: true }));

app.post('/api/upload', auth, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Only audio or video files allowed' });

  const id = path.parse(req.file.filename).name;
  const type = kindOf(req.file);
  const title = (req.body.title || req.file.originalname).slice(0, 120);
  const createdAt = new Date().toISOString();

  if (useMongo) {
    try {
      const contentType = req.file.mimetype || guessMime(req.file.filename);
      const gridFsId = await new Promise((resolve, reject) => {
        const uploadStream = bucket.openUploadStream(req.file.filename, {
          metadata: { contentType, title, type },
        });
        fs.createReadStream(req.file.path)
          .on('error', reject)
          .pipe(uploadStream)
          .on('error', reject)
          .on('finish', () => resolve(uploadStream.id));
      });
      const item = {
        id,
        type,
        title,
        url: '/uploads/' + req.file.filename,
        file: req.file.filename,
        createdAt,
      };
      await mediaCol.insertOne({ ...item, gridFsId, contentType, size: req.file.size });
      return res.json(item);
    } finally {
      fs.rm(req.file.path, { force: true }, () => {});
    }
  }

  const item = {
    id,
    type,
    title,
    url: '/uploads/' + req.file.filename,
    file: req.file.filename,
    createdAt,
  };
  const db = readDb();
  db.unshift(item);
  writeDb(db);
  return res.json(item);
});

app.delete('/api/media/:id', auth, async (req, res) => {
  if (useMongo) {
    const it = await mediaCol.findOne({ id: req.params.id });
    if (!it) return res.status(404).json({ error: 'Not found' });
    if (it.gridFsId) {
      try { await bucket.delete(it.gridFsId); } catch { /* already removed */ }
    }
    await mediaCol.deleteOne({ id: req.params.id });
    return res.json({ ok: true });
  }

  const db = readDb();
  const it = db.find((x) => x.id === req.params.id);
  if (!it) return res.status(404).json({ error: 'Not found' });
  fs.rm(path.join(UPLOAD_DIR, path.basename(it.file)), { force: true }, () => {});
  writeDb(db.filter((x) => x.id !== it.id));
  return res.json({ ok: true });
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
