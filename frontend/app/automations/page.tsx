'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '../../lib/api';

export default function AutomationsPage() {
  const [rules, setRules] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiClient('/automations')
      .then(setRules)
      .catch((err) => setError(err.message || 'No se pudo cargar automatizaciones'));
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
        <h1 className="text-3xl font-semibold">Automatizaciones</h1>
        <p className="mt-2 text-slate-400">Reglas de bienvenida, seguimiento y atención fuera de horario.</p>

        <div className="mt-8 space-y-4">
          {rules.length === 0 ? (
            <p className="text-slate-400">No hay reglas configuradas aún.</p>
          ) : (
            rules.map((rule) => (
              <div key={rule.id} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{rule.triggerType}</p>
                <h2 className="mt-2 text-xl font-semibold">{rule.name}</h2>
                <p className="mt-2 text-slate-400">Acción: {rule.actionType}</p>
              </div>
            ))
          )}
        </div>

        {error && <p className="mt-6 text-red-400">{error}</p>}
      </div>
    </main>
  );
}
