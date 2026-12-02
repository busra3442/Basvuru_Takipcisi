'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, getToken, clearToken } from '@/lib/api';
import StatsCards from '@/components/StatsCards';
import ApplicationForm from '@/components/ApplicationForm';
import ApplicationList from '@/components/ApplicationList';

export default function Home() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const query = filter ? `?status=${filter}` : '';
      const [apps, st] = await Promise.all([
        api(`/applications${query}`),
        api('/applications/stats'),
      ]);
      setApplications(apps);
      setStats(st);
      setError('');
    } catch (err) {
      if (err.status === 401) {
        clearToken();
        router.replace('/login');
        return;
      }
      setError(err.message);
    }
  }, [filter, router]);

  useEffect(() => {
    if (!getToken()) {
      router.replace('/login');
      return;
    }
    setReady(true);
    load();
  }, [load, router]);

  async function handleCreate(form) {
    await api('/applications', { method: 'POST', body: form });
    await load();
  }

  async function handleStatusChange(id, status) {
    try {
      await api(`/applications/${id}`, { method: 'PUT', body: { status } });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await api(`/applications/${id}`, { method: 'DELETE' });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLogout() {
    clearToken();
    router.replace('/login');
  }

  if (!ready) return null;

  return (
    <main className="container">
      <header className="header">
        <h1>Başvuru Takipçisi</h1>
        <button className="btn btn-ghost" onClick={handleLogout}>
          Çıkış
        </button>
      </header>

      {error && <div className="error">{error}</div>}

      <StatsCards stats={stats} />
      <ApplicationForm onCreate={handleCreate} />
      <ApplicationList
        applications={applications}
        filter={filter}
        onFilter={setFilter}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </main>
  );
}