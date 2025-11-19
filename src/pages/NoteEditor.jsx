import React, { useState, useEffect } from 'react';
import api from '../api/api';

export default function NoteEditor({ note = {}, onClose }) {
  const [title, setTitle] = useState(note.title || '');
  const [body, setBody] = useState(note.body || '');
  const [tags, setTags] = useState((note.tags || []).join(', '));
  const [saving, setSaving] = useState(false);

  useEffect(()=> {
    setTitle(note.title || '');
    setBody(note.body || '');
    setTags((note.tags || []).join(', '));
  }, [note]);

  const save = async () => {
    setSaving(true);
    const data = { title, body, tags: tags.split(',').map(t => t.trim()).filter(Boolean) };
    try {
      if (note._id) {
        await api.updateNote(note._id, data);
      } else {
        await api.createNote(data);
      }
      onClose();
    } catch (err) {
      alert('Error saving note');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{note._id ? 'Edit Note' : 'New Note'}</h3>
        <button onClick={onClose} className="text-slate-500">Close</button>
      </div>
      <div className="mt-3 space-y-2">
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="w-full border p-2 rounded" />
        <textarea placeholder="Body" value={body} onChange={e=>setBody(e.target.value)} className="w-full border p-2 rounded h-28" />
        <input placeholder="tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} className="w-full border p-2 rounded" />
        <div className="flex gap-2">
          <button onClick={save} disabled={saving} className="bg-indigo-600 text-white px-3 py-1 rounded">{saving ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
}
