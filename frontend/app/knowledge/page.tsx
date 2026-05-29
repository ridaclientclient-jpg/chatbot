'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '../../lib/api';

export default function KnowledgePage() {
  const [docs, setDocs] = useState<any[]>([]);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    apiClient('/knowledge')
      .then(setDocs)
      .catch((err) => setError(err.message || 'No se pudo cargar la base de conocimiento'));
  }, []);

  const handleAsk = async () => {
    if (!question.trim()) return;
    setError('');
    const result = await apiClient('/knowledge/answer', { method: 'POST', body: { question } });
    setAnswer(result.answer);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
        <h1 className="text-3xl font-semibold">Knowledge Base</h1>
        <p className="mt-2 text-slate-400">Alimenta el chatbot con información real del negocio.</p>

        <div className="mt-8 space-y-4">
          {docs.length === 0 ? (
            <p className="text-slate-400">No hay documentos aún.</p>
          ) : (
            docs.map((doc) => (
              <div key={doc.id} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                <h2 className="text-xl font-semibold">{doc.title}</h2>
                <p className="mt-2 text-slate-400">Fuente: {doc.source}</p>
              </div>
            ))
          )}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={4}
            placeholder="Pregunta a tu base de conocimiento..."
            className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
          />
          <button onClick={handleAsk} className="mt-4 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-400">
            Consultar conocimiento
          </button>
          {answer && <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900 p-6 text-slate-100">{answer}</div>}
          {error && <p className="mt-6 text-red-400">{error}</p>}
        </div>
      </div>
    </main>
  );
}
