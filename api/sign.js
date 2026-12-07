// POST /api/sign - creates a one-time signature so the browser can upload
// a file directly to Cloudinary. The file never passes through Vercel,
// so big videos work too.
import crypto from 'crypto';

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, ADMIN_PASSWORD } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(500).json({ error: 'Cloudinary is not set up yet. Add the CLOUDINARY_* settings in the Vercel project settings.' });
  }
  if (!ADMIN_PASSWORD) return res.status(500).json({ error: 'Server is not set up yet. Add ADMIN_PASSWORD in the Vercel project settings.' });
  if (req.headers['x-admin-password'] !== ADMIN_PASSWORD) return res.status(401).json({ error: 'Wrong password' });

  const publicId = String((req.body && req.body.publicId) || '').replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
  if (!publicId) return res.status(400).json({ error: 'Missing file name' });

  const folder = 'zibril';
  const timestamp = Math.floor(Date.now() / 1000);
  const toSign = 'folder=' + folder + '&public_id=' + publicId + '&timestamp=' + timestamp;
  const signature = crypto.createHash('sha1').update(toSign + CLOUDINARY_API_SECRET).digest('hex');

  return res.json({ timestamp, signature, folder, publicId, apiKey: CLOUDINARY_API_KEY, cloudName: CLOUDINARY_CLOUD_NAME });
}
