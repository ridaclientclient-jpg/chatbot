'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '../../lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    companyName: '',
    companyDomain: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      const result = await apiClient('/auth/register', { method: 'POST', body: form });
      localStorage.setItem('chatt_token', result.accessToken);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Error en el registro');
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-4xl items-center px-6 py-20">
        <div className="w-full rounded-3xl border border-slate-800 bg-slate-900/90 p-10 shadow-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold">Crea tu cuenta</h1>
            <p className="mt-2 text-slate-400">Registra tu empresa y comienza a automatizar atención con IA y WhatsApp.</p>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-slate-400">Nombre</span>
                <input
                  required
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-400">Apellido</span>
                <input
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-sm text-slate-400">Correo</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-400">Contraseña</span>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-slate-400">Nombre comercial</span>
                <input
                  required
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-400">Dominio / slug</span>
                <input
                  required
                  value={form.companyDomain}
                  onChange={(e) => setForm({ ...form, companyDomain: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
                />
              </label>
            </div>
            <button type="submit" className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-400">
              Crear cuenta
            </button>
            {error && <p className="text-sm text-red-400">{error}</p>}
          </form>
        </div>
      </div>
    </main>
  );
}
