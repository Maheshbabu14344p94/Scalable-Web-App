import React, { useEffect, useState } from 'react';
import api from '../api/api';
import NoteEditor from './NoteEditor';

export default function Dashboard({ user }) {
  const [notes, setNotes] = useState([]);
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [limit] = useState(10);

  const fetchNotes = async () => {
    try {
      const res = await api.getNotes({ q, page, limit });
      setNotes(res.data.notes);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchNotes(); }, [q, page]);

  const onDelete = async (id) => {
    if (!confirm('Delete note?')) return;
    await api.deleteNote(id);
    fetchNotes();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Your Notes</h2>
        <div className="flex gap-2">
          <input placeholder="Search notes..." value={q} onChange={e=>setQ(e.target.value)} className="border p-2 rounded" />
          <button onClick={()=>setEditing({})} className="bg-green-600 text-white px-3 py-1 rounded">New</button>
        </div>
      </div>

      {editing && <NoteEditor note={editing} onClose={()=>{ setEditing(null); fetchNotes(); }} />}

      <div className="grid sm:grid-cols-2 gap-4">
        {notes.map(n => (
          <div key={n._id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-medium">{n.title}</h3>
              <div className="text-sm text-slate-500">{new Date(n.updatedAt).toLocaleString()}</div>
            </div>
            <p className="mt-2 text-slate-700">{n.body?.slice(0,150)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={()=>setEditing(n)} className="px-2 py-1 border rounded">Edit</button>
              <button onClick={()=>onDelete(n._id)} className="px-2 py-1 border rounded text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-4">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 border rounded">Prev</button>
        <span>Page {page}</span>
        <button onClick={()=>setPage(p=>p+1)} className="px-3 py-1 border rounded">Next</button>
      </div>
    </div>
  );
}
