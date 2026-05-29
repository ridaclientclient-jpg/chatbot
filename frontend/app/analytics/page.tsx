'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '../../lib/api';

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiClient('/analytics/overview')
      .then(setData)
      .catch((err) => setError(err.message || 'No se pudo cargar analytics'));
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
        <h1 className="text-3xl font-semibold">Analytics</h1>
        <p className="mt-2 text-slate-400">Métricas del chatbot, contactos y tickets en tiempo real.</p>

        {data ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {Object.entries(data.summary).map(([label, value]) => (
              <div key={label} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{label}</p>
                <p className="mt-4 text-4xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-8 text-slate-400">Cargando métricas...</p>
        )}

        {error && <p className="mt-6 text-red-400">{error}</p>}
      </div>
    </main>
  );
}
