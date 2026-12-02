'use client';

import { STATUSES, STATUS_LABELS } from '@/lib/status';

export default function ApplicationList({
  applications,
  filter,
  onFilter,
  onStatusChange,
  onDelete,
}) {
  return (
    <div className="card">
      <h2>Başvurularım</h2>

      <div className="tabs">
        <button
          className={`tab ${filter === '' ? 'active' : ''}`}
          onClick={() => onFilter('')}
        >
          Tümü
        </button>
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`tab ${filter === s ? 'active' : ''}`}
            onClick={() => onFilter(s)}
          >
            {STATUS_LABELS[s]}
          </button>
        ))}
      </div>

      {applications.length === 0 && (
        <p className="empty">Bu filtrede başvuru yok.</p>
      )}

      {applications.map((app) => (
        <div key={app.id} className="app-item">
          <div>
            <div className="app-company">{app.company}</div>
            <div className="app-position">{app.position}</div>
            <div className="app-meta">{app.applied_date}</div>
            {app.note && <div className="app-note">{app.note}</div>}
          </div>

          <div className="app-actions">
            <select
              className={`badge ${app.status}`}
              value={app.status}
              onChange={(e) => onStatusChange(app.id, e.target.value)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>

            <button
              className="btn btn-danger"
              onClick={() => {
                if (confirm('Bu başvuru silinsin mi?')) onDelete(app.id);
              }}
            >
              Sil
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}