'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '../../lib/api';
import Link from 'next/link';

const emptyData = { stats: { openConversations: 0, contactCount: 0, customersAttended: 0 }, recentContacts: [], recentConversations: [], subscription: null };

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<any>(emptyData);
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('chatt_token')) {
      router.push('/login');
      return;
    }
    apiClient('/tenant/dashboard')
      .then(setData)
      .catch((err) => setError(err.message || 'No se pudo cargar el dashboard'));
  }, [router]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold">Panel de control</h1>
            <p className="mt-2 text-slate-400">Métricas de la empresa, conversaciones y estado del chatbot.</p>
          </div>
          <Link href="/chat" className="rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-400">
            Ir al chat
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Conversaciones activas</p>
            <p className="mt-4 text-4xl font-semibold">{data.stats.openConversations}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Clientes</p>
            <p className="mt-4 text-4xl font-semibold">{data.stats.contactCount}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Atendidos</p>
            <p className="mt-4 text-4xl font-semibold">{data.stats.customersAttended}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold">Suscripción</h2>
            <p className="mt-3 text-slate-400">Plan actual: {data.subscription?.plan ?? 'N/A'}</p>
            <p className="mt-3 text-sm text-slate-500">Límite mensual: {data.subscription?.monthlyLimit ?? '--'} mensajes</p>
          </section>
          <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold">Conversaciones recientes</h2>
            <div className="mt-4 space-y-3">
              {data.recentConversations.length === 0 ? (
                <p className="text-slate-400">No hay conversaciones recientes.</p>
              ) : (
                data.recentConversations.map((conversation: any) => (
                  <div key={conversation.id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    <p className="font-semibold">{conversation.title}</p>
                    <p className="text-sm text-slate-500">Actualizado: {new Date(conversation.updatedAt).toLocaleString()}</p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {error && <p className="mt-6 text-red-400">{error}</p>}
      </div>
    </main>
  );
}
