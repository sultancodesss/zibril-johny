// GET /api/media - lists everything uploaded to the "zibril" folder in Cloudinary.
// Returns the same shape the old local server returned: [{ id, type, title, url, createdAt }]
const AUDIO_FORMATS = ['mp3', 'm4a', 'wav', 'aac', 'ogg', 'flac'];

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) return res.json([]);

  try {
    const auth = Buffer.from(CLOUDINARY_API_KEY + ':' + CLOUDINARY_API_SECRET).toString('base64');
    const url = 'https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD_NAME + '/resources/video/upload?prefix=zibril/&max_results=100';
    const r = await fetch(url, { headers: { Authorization: 'Basic ' + auth } });
    if (!r.ok) return res.json([]);
    const data = await r.json();
    const items = (data.resources || [])
      .map((x) => {
        const base = x.public_id.split('/').pop().replace(/-[a-z0-9]{6}$/i, '').replace(/-+/g, ' ').trim();
        const fmt = String(x.format || '').toLowerCase();
        return {
          id: x.public_id,
          type: AUDIO_FORMATS.includes(fmt) ? 'audio' : 'video',
          title: base || 'Untitled',
          url: x.secure_url,
          createdAt: x.created_at,
        };
      })
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return res.json(items);
  } catch {
    return res.json([]);
  }
}
