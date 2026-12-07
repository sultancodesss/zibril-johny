// POST /api/delete - deletes one file from Cloudinary. Body: { "publicId": "zibril/..." }
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_PASSWORD || !CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(500).json({ error: 'Server is not set up yet.' });
  }
  if (req.headers['x-admin-password'] !== ADMIN_PASSWORD) return res.status(401).json({ error: 'Wrong password' });

  const publicId = String((req.body && req.body.publicId) || '');
  if (!publicId.startsWith('zibril/')) return res.status(400).json({ error: 'Bad file id' });

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = crypto.createHash('sha1').update('public_id=' + publicId + '&timestamp=' + timestamp + CLOUDINARY_API_SECRET).digest('hex');
  const body = new URLSearchParams({ public_id: publicId, timestamp: String(timestamp), api_key: CLOUDINARY_API_KEY, signature });

  try {
    const r = await fetch('https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD_NAME + '/video/destroy', { method: 'POST', body });
    const data = await r.json().catch(() => ({}));
    if (data.result === 'ok' || data.result === 'not found') return res.json({ ok: true });
    return res.status(400).json({ error: 'Delete failed' });
  } catch {
    return res.status(500).json({ error: 'Delete failed. Please try again.' });
  }
}
