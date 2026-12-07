import { useEffect, useRef, useState } from 'react';

const box = { maxWidth: 560, margin: '0 auto', padding: '0 16px' };
const inp = { width: '100%', padding: 12, margin: '8px 0', borderRadius: 8, border: '1px solid #555', background: '#111', color: '#fff', boxSizing: 'border-box' };
const btn = { padding: '12px 20px', borderRadius: 8, border: 0, background: '#b026ff', color: '#fff', fontWeight: 700, cursor: 'pointer' };

export default function Admin() {
  const [pw, setPw] = useState(() => sessionStorage.getItem('adminpw') || '');
  const [ok, setOk] = useState(false);
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [progress, setProgress] = useState(null);
  const fileInputRef = useRef(null);

  const load = () => fetch('/api/media').then((r) => r.json()).then(setItems).catch(() => {});

  const verifyPassword = async (password) => {
    let r;
    try {
      r = await fetch('/api/login', { method: 'POST', headers: { 'x-admin-password': password } });
    } catch {
      return { ok: false, msg: 'Cannot reach the server. Please try again.' };
    }
    if (r.status === 404 || (!(r.headers.get('content-type') || '').includes('json') && !r.ok)) {
      return { ok: false, msg: 'The upload server is not set up. Check the Vercel settings.' };
    }
    if (r.ok) {
      return { ok: true, msg: '' };
    }
    return { ok: false, msg: 'Wrong password.' };
  };

  const login = async (e) => {
    if (e) e.preventDefault();
    const res = await verifyPassword(pw);
    if (res.ok) {
      sessionStorage.setItem('adminpw', pw);
      setOk(true);
      setMsg('');
      load();
    } else {
      setMsg(res.msg);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem('adminpw');
    if (!saved) return;
    let active = true;
    verifyPassword(saved).then((res) => {
      if (!active) return;
      if (res.ok) {
        setOk(true);
        setMsg('');
        load();
      } else {
        sessionStorage.removeItem('adminpw');
      }
    });
    return () => { active = false; };
  }, []);

  const logout = () => {
    sessionStorage.removeItem('adminpw');
    setOk(false);
    setPw('');
    setItems([]);
    setMsg('');
  };

  const send = async () => {
    if (!file) return setMsg('Please choose a file first.');
    setMsg('');
    setProgress(0);
    const base = (title || file.name.replace(/\.[^.]+$/, '')).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'file';
    const publicId = base + '-' + Math.random().toString(36).slice(2, 8);
    let sig;
    try {
      const r = await fetch('/api/sign', { method: 'POST', headers: { 'x-admin-password': pw, 'Content-Type': 'application/json' }, body: JSON.stringify({ publicId }) });
      sig = await r.json();
      if (!r.ok) { setProgress(null); return setMsg(sig.error || 'Upload failed.'); }
    } catch {
      setProgress(null);
      return setMsg('Cannot reach the server. Please try again.');
    }
    const fd = new FormData();
    fd.append('file', file);
    fd.append('api_key', sig.apiKey);
    fd.append('timestamp', sig.timestamp);
    fd.append('signature', sig.signature);
    fd.append('folder', sig.folder);
    fd.append('public_id', sig.publicId);
    const x = new XMLHttpRequest();
    x.open('POST', 'https://api.cloudinary.com/v1_1/' + sig.cloudName + '/video/upload');
    x.upload.onprogress = (e) => e.lengthComputable && setProgress(Math.round((e.loaded / e.total) * 100));
    x.onload = () => {
      setProgress(null);
      if (x.status === 200) {
        setMsg('Upload complete!');
        setFile(null);
        setTitle('');
        if (fileInputRef.current) fileInputRef.current.value = '';
        setTimeout(load, 1000);
      } else {
        try { setMsg(JSON.parse(x.responseText).error.message); } catch { setMsg('Upload failed.'); }
      }
    };
    x.onerror = () => { setProgress(null); setMsg('Network error. Please try again.'); };
    x.send(fd);
  };

  const del = async (id) => {
    if (!confirm('Delete this item?')) return;
    await fetch('/api/delete', { method: 'POST', headers: { 'x-admin-password': pw, 'Content-Type': 'application/json' }, body: JSON.stringify({ publicId: id }) });
    load();
  };

  return (
    <div className="pt-section" style={{ minHeight: '80vh' }}>
      <div style={box}>
        <h1 className="section-title">Admin <span className="text-gradient">Upload</span></h1>
        {!ok ? (
          <form onSubmit={login}>
            <input style={inp} type="password" placeholder="Admin password" value={pw} onChange={(e) => setPw(e.target.value)} />
            <button style={btn} type="submit">Login</button>
          </form>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
              <button type="button" onClick={logout} style={{ ...btn, background: '#333', padding: '8px 14px' }}>Logout</button>
            </div>
            <input style={inp} placeholder="Title (song or video name)" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input ref={fileInputRef} style={inp} type="file" accept="audio/*,video/*" onChange={(e) => setFile(e.target.files[0])} />
            <button style={btn} onClick={send} disabled={progress !== null}>
              {progress !== null ? `Uploading ${progress}%` : 'Upload'}
            </button>
            <h3 style={{ marginTop: 32 }}>Uploaded files</h3>
            {items.length === 0 && <p style={{ color: '#888', marginTop: 8 }}>No uploaded files yet.</p>}
            {items.map((i) => (
              <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid #333' }}>
                <a href={i.url} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {i.type === 'video' ? '🎬' : '🎵'} {i.title}
                </a>
                <button onClick={() => del(i.id)} style={{ ...btn, background: '#c00', padding: '6px 12px', flexShrink: 0 }}>Delete</button>
              </div>
            ))}
          </>
        )}
        {msg && <p style={{ marginTop: 16 }}>{msg}</p>}
      </div>
    </div>
  );
}
