import React, { useState } from 'react';
import api from '../api/api';

export default function Profile({ user, setUser }) {
  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const res = await api.updateProfile({ name });
      setUser(res.data.user);
      alert('Saved');
    } catch (err) {
      alert('Error saving');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-semibold mb-4">Profile</h2>
      <div className="space-y-3">
        <div>
          <label className="block text-sm">Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="w-full border p-2 rounded" />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <div className="w-full p-2 border rounded bg-slate-50">{user?.email}</div>
        </div>
        <div className="flex gap-2">
          <button onClick={save} disabled={saving} className="bg-indigo-600 text-white px-3 py-1 rounded">{saving ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
}
