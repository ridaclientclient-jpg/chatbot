'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '../../lib/api';

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiClient('/reservations')
      .then(setReservations)
      .catch((err) => setError(err.message || 'No se pudo cargar reservas'));
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
        <h1 className="text-3xl font-semibold">Reservas</h1>
        <p className="mt-2 text-slate-400">Agenda citas y servicios de forma rápida con tu cliente.</p>

        <div className="mt-8 space-y-4">
          {reservations.length === 0 ? (
            <p className="text-slate-400">No hay reservas registradas.</p>
          ) : (
            reservations.map((reservation) => (
              <div key={reservation.id} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                <h2 className="text-xl font-semibold">{reservation.service}</h2>
                <p className="mt-2 text-slate-400">Cliente: {reservation.customerName}</p>
                <p className="text-sm text-slate-500">Programada: {new Date(reservation.scheduledAt).toLocaleString()}</p>
              </div>
            ))
          )}
        </div>

        {error && <p className="mt-6 text-red-400">{error}</p>}
      </div>
    </main>
  );
}
