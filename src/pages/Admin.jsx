import { useEffect, useRef, useState } from 'react';
import { Film, Music2, Trash2, Upload, LogOut, ArrowUpRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import './Admin.css';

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
    <div className="admin-page page-shell">
      <div className="container">
        <SectionHeader
          index="06"
          eyebrow="Media Studio"
          title="Studio"
          accentWord="upload"
          lead="Manage direct audio and video releases published to the Music and Videos archives."
          as="h1"
          rightSlot={
            ok ? (
              <button type="button" onClick={logout} className="btn-outline">
                <LogOut size={15} aria-hidden="true" />
                Sign Out
              </button>
            ) : null
          }
        />

        <div className="admin-shell editorial-panel">
          {!ok ? (
            <form onSubmit={login} className="admin-form">
              <div className="field">
                <label htmlFor="admin-password">Admin Password</label>
                <input
                  id="admin-password"
                  type="password"
                  placeholder="Enter studio password"
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-primary">
                Unlock Studio
              </button>
            </form>
          ) : (
            <div className="admin-workspace">
              <div className="admin-form">
                <div className="field">
                  <label htmlFor="media-title">Track or Video Title</label>
                  <input
                    id="media-title"
                    placeholder="e.g. Live Acoustic Session"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="media-file">Audio or Video File</label>
                  <input
                    id="media-file"
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*,video/*"
                    onChange={(e) => setFile(e.target.files[0])}
                  />
                </div>

                <div className="admin-upload-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={send}
                    disabled={progress !== null}
                  >
                    <Upload size={16} aria-hidden="true" />
                    {progress !== null ? `Uploading ${progress}%` : 'Publish File'}
                  </button>
                </div>

                {progress !== null && (
                  <div className="admin-progress" aria-label={`Upload progress ${progress}%`}>
                    <div className="admin-progress__bar" style={{ width: `${progress}%` }} />
                  </div>
                )}
              </div>

              <div className="admin-list-section">
                <h2 className="admin-list-heading">Uploaded Files ({items.length})</h2>
                {items.length === 0 ? (
                  <p className="admin-empty">No uploaded files yet.</p>
                ) : (
                  <div className="admin-list">
                    {items.map((item) => (
                      <div key={item.id} className="admin-item">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="admin-item__link"
                        >
                          <span className="admin-item__icon" aria-hidden="true">
                            {item.type === 'video' ? <Film size={16} /> : <Music2 size={16} />}
                          </span>
                          <span className="admin-item__title">{item.title}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => del(item.id)}
                          className="admin-delete-btn"
                          aria-label={`Delete ${item.title}`}
                        >
                          <Trash2 size={15} aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {msg && (
            <p className="admin-status" role="status">
              {msg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
