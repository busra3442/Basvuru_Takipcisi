'use client';

import { useState } from 'react';
import { STATUSES, STATUS_LABELS } from '@/lib/status';

const today = () => new Date().toISOString().slice(0, 10);

const emptyForm = () => ({
  company: '',
  position: '',
  status: 'applied',
  applied_date: today(),
  note: '',
});

export default function ApplicationForm({ onCreate }) {
  const [form, setForm] = useState(emptyForm());
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      await onCreate(form);
      setForm(emptyForm());
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Yeni Başvuru</h2>

      {error && <div className="error">{error}</div>}

      <div className="form-grid">
        <label className="field">
          Şirket
          <input
            value={form.company}
            onChange={(e) => update('company', e.target.value)}
            required
          />
        </label>

        <label className="field">
          Pozisyon
          <input
            value={form.position}
            onChange={(e) => update('position', e.target.value)}
            required
          />
        </label>

        <label className="field">
          Durum
          <select
            value={form.status}
            onChange={(e) => update('status', e.target.value)}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          Başvuru tarihi
          <input
            type="date"
            value={form.applied_date}
            onChange={(e) => update('applied_date', e.target.value)}
            required
          />
        </label>

        <label className="field full">
          Not
          <textarea
            rows={2}
            value={form.note}
            onChange={(e) => update('note', e.target.value)}
          />
        </label>
      </div>

      <button className="btn btn-primary" disabled={saving}>
        {saving ? 'Kaydediliyor...' : 'Başvuru Ekle'}
      </button>
    </form>
  );
}