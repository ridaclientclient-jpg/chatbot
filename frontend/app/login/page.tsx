'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { apiClient } from '../../lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      const data = await apiClient('/auth/login', { method: 'POST', body: { email, password } });
      localStorage.setItem('chatt_token', data.accessToken);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Credenciales incorrectas');
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-20">
        <div className="w-full rounded-3xl border border-slate-800 bg-slate-900/90 p-10 shadow-2xl">
          <h1 className="text-3xl font-semibold">Iniciar sesión</h1>
          <p className="mt-3 text-slate-400">Accede a tu panel de chatbot empresarial.</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <label className="block">
              <span className="text-sm text-slate-400">Correo electrónico</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-400">Contraseña</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
              />
            </label>
            <button type="submit" className="w-full rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">
              Entrar
            </button>
            {error && <p className="text-sm text-red-400">{error}</p>}
          </form>
        </div>
      </div>
    </main>
  );
}
