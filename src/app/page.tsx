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
      notes: 'Not rich, freelance content work. Public SFW/soft first. Face lock: honey-blonde wavy hair, green eyes, light freckles, gold hoops.',
    },
    {
      id: 'leah',
      name: 'Leah Bates',
      age: 22,
      phase: 'Initial',
      location: 'Manchester, small rented flat',
      status: 'active',
      notes: 'Medium brown hair in two low messy pigtails, green-hazel eyes, light freckles. Cosy gamer / girl next door. Paid niche: shy gamer girlfriend / GFE.',
    },
    {
      id: 'victoria',
      name: 'Victoria Lane',
      age: 45,
      phase: 'Initial',
      location: 'Brighton, two-bed flat, seafront',
      status: 'active',
      notes: 'Long straight light-to-medium brown hair with highlights. Grey-blue eyes. Curvy, mature features. Divorced, dating again. Public: SFW/soft tease. Fanvue: lingerie, explicit, PPV.',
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
      drive_folder: 'TBD',
      created: '2026-09-23',
    },
  ],
  calendar: [] as any[],
  prompts: [
    { id: 'sophie-face-lock', avatar_id: 'sophie', type: 'face', content: 'honey-blonde wavy hair, green eyes, light freckles, gold hoops, natural skin', version: '2026-10-22' },
    { id: 'leah-profile', avatar_id: 'leah', type: 'profile', content: '22yo British, Manchester. Medium brown hair in two low messy pigtails with face-framing strands, green-hazel eyes, light freckles, soft oval face. Soft slightly curvy girl-next-door.', version: '2026-11-25' },
    { id: 'victoria-profile', avatar_id: 'victoria', type: 'profile', content: '45yo British glam. Long straight light-to-medium brown hair with lighter highlights, grey-blue eyes, soft oval face, defined cheekbones, warm smile lines. Curvy large bust, ~5\'6".', version: '2026-11-25' },
  ],
};

type Data = typeof INITIAL_DATA;

export default function Home() {
  const [data, setData] = useState<Data>(INITIAL_DATA);
  const [page, setPage] = useState('Overview');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('avatar-hq');
    if (saved) {
      try { setData(JSON.parse(saved)); } catch {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem('avatar-hq', JSON.stringify(data));
  }, [data, loaded]);

  const pages = ['Overview', 'Avatars', 'Sets', 'Calendar', 'Prompts'];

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
          {page === 'Prompts' && <Prompts data={data} setData={setData} />}
        </main>
      </div>
    </div>
  );
}

function Overview({ data }: { data: Data }) {
  return (
    <div>
      <h2 className="text-2xl font-medium mb-6">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {data.avatars.map((a) => {
          const sets = data.sets.filter((s) => s.avatar_id === a.id).length;
          const cal = data.calendar.filter((c) => c.avatar_id === a.id).length;
          return (
            <div key={a.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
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
      <div className="text-sm text-zinc-500">
        {data.avatars.length} avatars · {data.sets.length} sets · {data.calendar.length} calendar items · {data.prompts.length} prompts
      </div>
    </div>
  );
}

function Avatars({ data, setData }: { data: Data; setData: (d: Data) => void }) {
  const [selected, setSelected] = useState(data.avatars[0]?.id || '');
  const avatar = data.avatars.find((a) => a.id === selected);
  if (!avatar) return null;

  const update = (field: string, value: string) => {
    setData({
      ...data,
      avatars: data.avatars.map((a) => (a.id === selected ? { ...a, [field]: value } : a)),
    });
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

      <div className="space-y-4 max-w-xl">
        <Field label="Phase" value={avatar.phase} onChange={(v) => update('phase', v)} />
        <Field label="Location" value={avatar.location} onChange={(v) => update('location', v)} />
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
          <label className="block text-xs text-zinc-500 mb-1">Notes</label>
          <textarea
            value={avatar.notes}
            onChange={(e) => update('notes', e.target.value)}
            rows={4}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm"
          />
        </div>
        <p className="text-xs text-zinc-500">Changes auto-save in this browser.</p>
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
  const [form, setForm] = useState({ avatar_id: 'sophie', date: '', platform: 'Instagram', content_type: 'Reel', caption: '' });

  const add = () => {
    if (!form.date) return;
    const item = { ...form, id: `${form.avatar_id}-${form.date}-${form.platform}`, status: 'planned' };
    setData({ ...data, calendar: [...data.calendar, item] });
    setForm({ ...form, caption: '' });
  };

  return (
    <div>
      <h2 className="text-2xl font-medium mb-4">Calendar</h2>
      <div className="space-y-2 mb-8">
        {data.calendar.length === 0 && <p className="text-zinc-500 text-sm">No items yet.</p>}
        {data.calendar.map((c) => (
          <div key={c.id} className="text-sm border-b border-zinc-800 py-2">
            <span className="text-zinc-400">{c.date}</span> · {c.avatar_id} · {c.platform} · {c.content_type}
            {c.caption && <div className="text-zinc-500 text-xs mt-1">{c.caption}</div>}
          </div>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 max-w-md space-y-3">
        <h3 className="text-sm font-medium">Add item</h3>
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
        <textarea placeholder="Caption / notes" value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} rows={2} className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1.5 text-sm" />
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
