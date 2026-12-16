'use client';

import { useState, useEffect } from 'react';

const INITIAL_DATA = {
  avatars: [
    {
      id: 'sophie',
      name: 'Sophie Laurent',
      age: 22,
      phase: '1 — arrival and settling in Nerja',
      location: 'Nerja, Spain (white Airbnb, sea-view balcony, Burriana Beach)',
      status: 'active',
      voice: 'Casual young British / London accent',
      faceLock: 'honey-blonde wavy hair, green eyes, light freckles, gold hoops, natural skin',
      faceLockImages: [] as string[],
      notes: 'Not rich, freelance content work. Public SFW/soft first.',
      platforms: 'IG @Sophie_Laurent_X · Fanvue · Buffer (IG+X) · Metricool (FB+TikTok+Threads)',
    },
    {
      id: 'leah',
      name: 'Leah Bates',
      age: 22,
      phase: 'Initial',
      location: 'Manchester, small rented flat',
      status: 'active',
      voice: 'Soft British, girl-next-door',
      faceLock: 'Medium brown hair in two low messy pigtails with face-framing strands, green-hazel eyes, light freckles, soft oval face',
      faceLockImages: [] as string[],
      notes: 'Cosy gamer / girl next door. Paid niche: shy gamer girlfriend / GFE.',
      platforms: 'TBD',
    },
    {
      id: 'victoria',
      name: 'Victoria Lane',
      age: 45,
      phase: 'Initial',
      location: 'Brighton, two-bed flat, seafront',
      status: 'active',
      voice: 'Confident, classy, lightly flirty British',
      faceLock: 'Long straight light-to-medium brown hair with lighter highlights, grey-blue eyes, soft oval face, defined cheekbones, warm smile lines',
      faceLockImages: [] as string[],
      notes: 'Divorced, dating again. Public: SFW/soft tease. Fanvue: lingerie, explicit, PPV.',
      platforms: 'TBD',
    },
  ],
  sets: [
    {
      id: 'sophie-frosted-shower',
      avatar_id: 'sophie',
      slug: 'frosted-shower',
      temperature: 'Fanvue PPV',
      status: 'in progress',
      description: 'Sophie nude behind wet slightly-frosted shower door, camera outside looking in. Shot 2: full back to camera, bent over, ass on glass.',
      drive_folder: '',
      created: '2026-09-23',
    },
  ],
  calendar: [
    {
      id: 'example-sophie-ig',
      avatar_id: 'sophie',
      date: '2026-12-16',
      platform: 'Instagram',
      content_type: 'Reel',
      caption: 'morning balcony view · still settling in',
      media_url: '',
      status: 'idea',
      notes: '',
    },
  ] as any[],
  prompts: [
    { id: 'sophie-face-lock', avatar_id: 'sophie', type: 'face', content: 'honey-blonde wavy hair, green eyes, light freckles, gold hoops, natural skin', version: '2026-10-22' },
    { id: 'leah-profile', avatar_id: 'leah', type: 'profile', content: '22yo British, Manchester. Medium brown hair in two low messy pigtails with face-framing strands, green-hazel eyes, light freckles, soft oval face. Soft slightly curvy girl-next-door.', version: '2026-11-25' },
    { id: 'victoria-profile', avatar_id: 'victoria', type: 'profile', content: '45yo British glam. Long straight light-to-medium brown hair with lighter highlights, grey-blue eyes, soft oval face, defined cheekbones, warm smile lines. Curvy large bust, ~5\'6".', version: '2026-11-25' },
  ],
  links: [
    { id: 'sophie-ig', avatar_id: 'sophie', label: 'Instagram', url: 'https://instagram.com/Sophie_Laurent_X', note: 'Main funnel' },
    { id: 'sophie-drive', avatar_id: 'sophie', label: 'Drive root', url: '', note: 'Avatar/Sophie folder' },
    { id: 'buffer', avatar_id: 'global', label: 'Buffer', url: 'https://buffer.com', note: 'IG + X' },
    { id: 'metricool', avatar_id: 'global', label: 'Metricool', url: 'https://metricool.com', note: 'FB + TikTok + Threads' },
  ],
  vault: [] as any[],
};

type Data = typeof INITIAL_DATA;

export default function Home() {
  const [data, setData] = useState<Data>(INITIAL_DATA);
  const [page, setPage] = useState('Overview');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('avatar-hq');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const merged = {
          ...INITIAL_DATA,
          ...parsed,
          avatars: (parsed.avatars || INITIAL_DATA.avatars).map((a: any) => ({
            ...INITIAL_DATA.avatars.find((ia) => ia.id === a.id) || {},
            ...a,
            faceLockImages: a.faceLockImages || [],
          })),
          links: parsed.links || INITIAL_DATA.links,
          vault: parsed.vault || [],
          calendar: parsed.calendar || [],
        };
        setData(merged);
      } catch {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem('avatar-hq', JSON.stringify(data));
  }, [data, loaded]);

  const pages = ['Overview', 'Avatars', 'Sets', 'Calendar', 'Vault', 'Prompts', 'Links'];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">Avatar HQ</h1>
        <span className="text-xs text-zinc-500">Sophie · Leah · Victoria</span>
      </header>

      <div className="flex">
        <aside className="w-48 border-r border-zinc-800 min-h-[calc(100vh-57px)] p-4 space-y-1">
          {pages.map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                page === p ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:bg-zinc-900'
              }`}
            >
              {p}
            </button>
          ))}
        </aside>

        <main className="flex-1 p-6 max-w-5xl">
          {page === 'Overview' && <Overview data={data} />}
          {page === 'Avatars' && <Avatars data={data} setData={setData} />}
          {page === 'Sets' && <Sets data={data} setData={setData} />}
          {page === 'Calendar' && <Calendar data={data} setData={setData} />}
          {page === 'Vault' && <Vault data={data} setData={setData} />}
          {page === 'Prompts' && <Prompts data={data} setData={setData} />}
          {page === 'Links' && <Links data={data} setData={setData} />}
        </main>
      </div>
    </div>
  );
}

function Overview({ data }: { data: Data }) {
  const [today, setToday] = useState('');
  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);
  const todays = today ? data.calendar.filter((c) => c.date === today) : [];

  return (
    <div>
      <h2 className="text-2xl font-medium mb-6">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {data.avatars.map((a) => {
          const sets = data.sets.filter((s) => s.avatar_id === a.id).length;
          const cal = data.calendar.filter((c) => c.avatar_id === a.id).length;
          const img = a.faceLockImages?.[0];
          return (
            <div key={a.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              {img && <img src={img} alt="" className="w-full h-32 object-cover rounded-md mb-3" />}
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">{a.name}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">{a.status}</span>
              </div>
              <p className="text-sm text-zinc-400 mb-1">{a.phase}</p>
              <p className="text-sm text-zinc-500 mb-3">{a.location}</p>
              <div className="text-xs text-zinc-500">Sets {sets} · Calendar {cal}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
        <h3 className="font-medium mb-3">Today</h3>
        {todays.length === 0 && <p className="text-sm text-zinc-500">Nothing scheduled for today.</p>}
        {todays.map((c) => (
          <div key={c.id} className="text-sm py-1 border-b border-zinc-800 last:border-0">
            {c.avatar_id} · {c.platform} · {c.content_type} · <span className="text-zinc-400">{c.status}</span>
            {c.caption && <div className="text-xs text-zinc-500 mt-0.5">{c.caption.slice(0, 80)}{c.caption.length > 80 ? '…' : ''}</div>}
          </div>
        ))}
      </div>

      <div className="text-sm text-zinc-500">
        {data.avatars.length} avatars · {data.sets.length} sets · {data.calendar.length} calendar · {data.vault?.length || 0} vault · {data.prompts.length} prompts · {data.links?.length || 0} links
      </div>
    </div>
  );
}

function Avatars({ data, setData }: { data: Data; setData: (d: Data) => void }) {
  const [selected, setSelected] = useState(data.avatars[0]?.id || '');
  const [newImageUrl, setNewImageUrl] = useState('');
  const avatar = data.avatars.find((a) => a.id === selected);
  if (!avatar) return null;

  const update = (field: string, value: any) => {
    setData({
      ...data,
      avatars: data.avatars.map((a) => (a.id === selected ? { ...a, [field]: value } : a)),
    });
  };

  const addImage = () => {
    if (!newImageUrl.trim()) return;
    const imgs = [...(avatar.faceLockImages || []), newImageUrl.trim()];
    update('faceLockImages', imgs);
    setNewImageUrl('');
  };

  const removeImage = (idx: number) => {
    const imgs = (avatar.faceLockImages || []).filter((_, i) => i !== idx);
    update('faceLockImages', imgs);
  };

  return (
    <div>
      <h2 className="text-2xl font-medium mb-4">Avatars</h2>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 mb-6 text-sm"
      >
        {data.avatars.map((a) => (
          <option key={a.id} value={a.id}>{a.name}</option>
        ))}
      </select>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Field label="Name" value={avatar.name} onChange={(v) => update('name', v)} />
          <Field label="Age" value={String(avatar.age)} onChange={(v) => update('age', Number(v) || 0)} />
          <Field label="Phase" value={avatar.phase} onChange={(v) => update('phase', v)} />
          <Field label="Location" value={avatar.location} onChange={(v) => update('location', v)} />
          <Field label="Voice" value={avatar.voice || ''} onChange={(v) => update('voice', v)} />
          <Field label="Platforms" value={avatar.platforms || ''} onChange={(v) => update('platforms', v)} />
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Status</label>
            <select
              value={avatar.status}
              onChange={(e) => update('status', e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm"
            >
              <option>active</option>
              <option>paused</option>
              <option>archived</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Face lock (text)</label>
            <textarea
              value={avatar.faceLock || ''}
              onChange={(e) => update('faceLock', e.target.value)}
              rows={3}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Notes</label>
            <textarea
              value={avatar.notes}
              onChange={(e) => update('notes', e.target.value)}
              rows={3}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm"
            />
          </div>
          <p className="text-xs text-zinc-500">Changes auto-save in this browser.</p>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-3">Face lock images</h3>
          <div className="space-y-3">
            {(avatar.faceLockImages || []).map((url, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                <img src={url} alt="" className="w-20 h-20 object-cover rounded" onError={(e) => (e.currentTarget.style.display = 'none')} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-zinc-400 truncate">{url}</p>
                  <button onClick={() => removeImage(idx)} className="text-xs text-red-400 mt-1">Remove</button>
                </div>
              </div>
            ))}
            {(avatar.faceLockImages || []).length === 0 && (
              <p className="text-sm text-zinc-500">No face lock images yet. Paste a URL below.</p>
            )}
          </div>
          <div className="flex gap-2 mt-4">
            <input
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="https://... image URL"
              className="flex-1 bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm"
            />
            <button onClick={addImage} className="bg-white text-black text-sm px-3 py-2 rounded-md">Add</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sets({ data, setData }: { data: Data; setData: (d: Data) => void }) {
  const [filter, setFilter] = useState('All');
  const sets = filter === 'All' ? data.sets : data.sets.filter((s) => s.avatar_id === filter);

  const updateStatus = (id: string, status: string) => {
    setData({
      ...data,
      sets: data.sets.map((s) => (s.id === id ? { ...s, status } : s)),
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-medium mb-4">Sets</h2>
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 mb-6 text-sm"
      >
        <option>All</option>
        {data.avatars.map((a) => <option key={a.id}>{a.id}</option>)}
      </select>

      <div className="space-y-3">
        {sets.map((s) => (
          <div key={s.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-medium">{s.avatar_id} — {s.slug}</div>
                <div className="text-sm text-zinc-400">{s.temperature} · {s.created}</div>
                <p className="text-sm mt-2 text-zinc-300">{s.description}</p>
                {s.drive_folder && <p className="text-xs text-zinc-500 mt-1">Drive: {s.drive_folder}</p>}
              </div>
              <select
                value={s.status}
                onChange={(e) => updateStatus(s.id, e.target.value)}
                className="bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs"
              >
                {['idea', 'generating', 'in progress', 'ready', 'posted', 'archived'].map((st) => (
                  <option key={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
        {sets.length === 0 && <p className="text-zinc-500 text-sm">No sets.</p>}
      </div>
    </div>
  );
}

function Calendar({ data, setData }: { data: Data; setData: (d: Data) => void }) {
  const [form, setForm] = useState({
    avatar_id: 'sophie',
    date: '',
    platform: 'Instagram',
    content_type: 'Reel',
    caption: '',
    media_url: '',
    notes: '',
  });
  const [filter, setFilter] = useState('All');

  const add = () => {
    if (!form.date) return;
    const item = {
      ...form,
      id: `${form.avatar_id}-${form.date}-${Date.now()}`,
      status: 'idea',
    };
    setData({ ...data, calendar: [...data.calendar, item] });
    setForm({ ...form, caption: '', media_url: '', notes: '' });
  };

  const updateStatus = (id: string, status: string) => {
    setData({
      ...data,
      calendar: data.calendar.map((c) => (c.id === id ? { ...c, status } : c)),
    });
  };

  const remove = (id: string) => {
    setData({ ...data, calendar: data.calendar.filter((c) => c.id !== id) });
  };

  const copyCaption = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const items = filter === 'All' ? data.calendar : data.calendar.filter((c) => c.avatar_id === filter);
  const sorted = [...items].sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  return (
    <div>
      <h2 className="text-2xl font-medium mb-4">Calendar</h2>
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 mb-4 text-sm"
      >
        <option>All</option>
        {data.avatars.map((a) => <option key={a.id}>{a.id}</option>)}
      </select>

      <div className="space-y-3 mb-8">
        {sorted.length === 0 && <p className="text-zinc-500 text-sm">No items yet.</p>}
        {sorted.map((c) => (
          <div key={c.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <div className="text-sm font-medium">
                  {c.date} · {c.avatar_id} · {c.platform} · {c.content_type}
                </div>
                {c.caption && <p className="text-sm text-zinc-300 mt-2 whitespace-pre-wrap">{c.caption}</p>}
                {c.media_url && (
                  <a href={c.media_url} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline block mt-1">Media link</a>
                )}
                {c.notes && <p className="text-xs text-zinc-500 mt-1">{c.notes}</p>}
              </div>
              <div className="flex flex-col gap-2 items-end">
                <select
                  value={c.status || 'idea'}
                  onChange={(e) => updateStatus(c.id, e.target.value)}
                  className="bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs"
                >
                  {['idea', 'ready', 'scheduled', 'posted'].map((st) => <option key={st}>{st}</option>)}
                </select>
                {c.caption && (
                  <button onClick={() => copyCaption(c.caption)} className="text-xs text-zinc-400 hover:text-white">Copy caption</button>
                )}
                <button onClick={() => remove(c.id)} className="text-xs text-red-400">Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 max-w-lg space-y-3">
        <h3 className="text-sm font-medium">Add calendar item</h3>
        <select value={form.avatar_id} onChange={(e) => setForm({ ...form, avatar_id: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm">
          {data.avatars.map((a) => <option key={a.id}>{a.id}</option>)}
        </select>
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm">
          {['Instagram', 'TikTok', 'X', 'Threads', 'Facebook', 'Fanvue'].map((p) => <option key={p}>{p}</option>)}
        </select>
        <select value={form.content_type} onChange={(e) => setForm({ ...form, content_type: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm">
          {['Post', 'Reel', 'Story', 'PPV', 'Custom'].map((t) => <option key={t}>{t}</option>)}
        </select>
        <input placeholder="Media URL (image or reel)" value={form.media_url} onChange={(e) => setForm({ ...form, media_url: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <textarea placeholder="Caption" value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} rows={3} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <input placeholder="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <button onClick={add} className="bg-white text-black text-sm px-4 py-1.5 rounded-md font-medium">Add</button>
      </div>
    </div>
  );
}

function Vault({ data, setData }: { data: Data; setData: (d: Data) => void }) {
  const [form, setForm] = useState({ avatar_id: 'sophie', type: 'image', url: '', label: '', notes: '' });
  const [filter, setFilter] = useState('All');

  const add = () => {
    if (!form.url) return;
    const item = { ...form, id: `vault-${Date.now()}` };
    setData({ ...data, vault: [...(data.vault || []), item] });
    setForm({ ...form, url: '', label: '', notes: '' });
  };

  const remove = (id: string) => {
    setData({ ...data, vault: (data.vault || []).filter((v) => v.id !== id) });
  };

  const items = filter === 'All' ? (data.vault || []) : (data.vault || []).filter((v) => v.avatar_id === filter);

  return (
    <div>
      <h2 className="text-2xl font-medium mb-4">Vault</h2>
      <p className="text-sm text-zinc-500 mb-4">Store links to images and reels. Attach them to calendar items when ready.</p>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 mb-4 text-sm"
      >
        <option>All</option>
        {data.avatars.map((a) => <option key={a.id}>{a.id}</option>)}
      </select>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {items.map((v) => (
          <div key={v.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
            {v.type === 'image' && v.url && (
              <img src={v.url} alt="" className="w-full h-32 object-cover rounded mb-2" onError={(e) => (e.currentTarget.style.display = 'none')} />
            )}
            <div className="text-sm font-medium">{v.label || 'Untitled'}</div>
            <div className="text-xs text-zinc-500">{v.avatar_id} · {v.type}</div>
            {v.notes && <p className="text-xs text-zinc-400 mt-1">{v.notes}</p>}
            <a href={v.url} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline block mt-1">Open</a>
            <button onClick={() => remove(v.id)} className="text-xs text-red-400 mt-1">Remove</button>
          </div>
        ))}
        {items.length === 0 && <p className="text-zinc-500 text-sm col-span-full">No assets in vault yet.</p>}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 max-w-md space-y-3">
        <h3 className="text-sm font-medium">Add to vault</h3>
        <select value={form.avatar_id} onChange={(e) => setForm({ ...form, avatar_id: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm">
          {data.avatars.map((a) => <option key={a.id}>{a.id}</option>)}
        </select>
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm">
          <option value="image">Image</option>
          <option value="reel">Reel / Video</option>
        </select>
        <input placeholder="Label" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <input placeholder="https://... URL" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <input placeholder="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <button onClick={add} className="bg-white text-black text-sm px-4 py-1.5 rounded-md font-medium">Add</button>
      </div>
    </div>
  );
}

function Prompts({ data, setData }: { data: Data; setData: (d: Data) => void }) {
  return (
    <div>
      <h2 className="text-2xl font-medium mb-4">Prompts</h2>
      <div className="space-y-3">
        {data.prompts.map((p) => (
          <div key={p.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
            <div className="text-sm font-medium mb-1">{p.avatar_id} — {p.type} <span className="text-zinc-500 text-xs">v{p.version}</span></div>
            <p className="text-sm text-zinc-300">{p.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Links({ data, setData }: { data: Data; setData: (d: Data) => void }) {
  const [form, setForm] = useState({ avatar_id: 'global', label: '', url: '', note: '' });

  const add = () => {
    if (!form.label || !form.url) return;
    const item = { ...form, id: `${form.avatar_id}-${Date.now()}` };
    setData({ ...data, links: [...(data.links || []), item] });
    setForm({ avatar_id: 'global', label: '', url: '', note: '' });
  };

  const remove = (id: string) => {
    setData({ ...data, links: (data.links || []).filter((l) => l.id !== id) });
  };

  return (
    <div>
      <h2 className="text-2xl font-medium mb-4">Links</h2>
      <div className="space-y-2 mb-8">
        {(data.links || []).map((l) => (
          <div key={l.id} className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-lg p-3">
            <div>
              <a href={l.url} target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-400 hover:underline">{l.label}</a>
              <div className="text-xs text-zinc-500">{l.avatar_id} {l.note && `· ${l.note}`}</div>
            </div>
            <button onClick={() => remove(l.id)} className="text-xs text-red-400">Remove</button>
          </div>
        ))}
        {(data.links || []).length === 0 && <p className="text-zinc-500 text-sm">No links yet.</p>}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 max-w-md space-y-3">
        <h3 className="text-sm font-medium">Add link</h3>
        <select value={form.avatar_id} onChange={(e) => setForm({ ...form, avatar_id: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm">
          <option value="global">Global</option>
          {data.avatars.map((a) => <option key={a.id} value={a.id}>{a.id}</option>)}
        </select>
        <input placeholder="Label" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <input placeholder="https://..." value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <input placeholder="Note (optional)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
        <button onClick={add} className="bg-white text-black text-sm px-4 py-1.5 rounded-md font-medium">Add</button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs text-zinc-500 mb-1">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm"
      />
    </div>
  );
}
