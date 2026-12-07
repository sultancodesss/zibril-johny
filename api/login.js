// POST /api/login - checks the admin password. Runs on Vercel.
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return res.status(500).json({ error: 'Server is not set up yet. Add ADMIN_PASSWORD in the Vercel project settings.' });
  if (req.headers['x-admin-password'] !== pw) return res.status(401).json({ error: 'Wrong password' });
  return res.json({ ok: true });
}
