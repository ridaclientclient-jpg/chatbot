'use client';

import { useState } from 'react';
import { apiClient } from '../../lib/api';

const plans = [
  { key: 'FREE', label: 'Gratis' },
  { key: 'STARTER', label: 'Starter' },
  { key: 'SCALE', label: 'Scale' },
  { key: 'ENTERPRISE', label: 'Enterprise' },
];

export default function PaymentsPage() {
  const [selectedPlan, setSelectedPlan] = useState('STARTER');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleCheckout = async () => {
    setError('');
    setSuccess('');
    try {
      const data = await apiClient('/payments/checkout', {
        method: 'POST',
        body: { plan: selectedPlan, returnUrl: window.location.href },
      });
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      setError(err.message || 'No se pudo iniciar el pago');
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
        <h1 className="text-3xl font-semibold">Pagos</h1>
        <p className="mt-2 text-slate-400">Actualiza tu plan y configura cobros recurrentes con Stripe.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {plans.map((plan) => (
            <button
              key={plan.key}
              onClick={() => setSelectedPlan(plan.key)}
              className={`rounded-3xl border px-6 py-6 text-left transition ${selectedPlan === plan.key ? 'border-brand-500 bg-slate-950' : 'border-slate-800 bg-slate-900/70 hover:border-slate-600'}`}
            >
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{plan.label}</p>
            </button>
          ))}
        </div>

        <button onClick={handleCheckout} className="mt-8 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-400">
          Pagar plan seleccionado
        </button>

        {error && <p className="mt-6 text-red-400">{error}</p>}
        {success && <p className="mt-6 text-green-400">{success}</p>}
      </div>
    </main>
  );
}
