'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '../../lib/api';

export default function ChatPage() {
  const router = useRouter();
  const [conversations, setConversations] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('chatt_token')) {
      router.push('/login');
      return;
    }
    apiClient('/conversations')
      .then((data) => setConversations(data))
      .catch((err) => setError(err.message || 'No se pudo cargar el chat'));
  }, [router]);

  useEffect(() => {
    if (selected) {
      setMessages(selected.messages || []);
    }
  }, [selected]);

  const handleSend = async () => {
    if (!selected || !prompt.trim()) return;
    try {
      const message = await apiClient('/conversations/message', { method: 'POST', body: { conversationId: selected.id, content: prompt } });
      const aiResponse = await apiClient(`/conversations/${selected.id}/ai`, { method: 'POST', body: { prompt, tone: 'amistoso' } });
      setMessages((current) => [...current, message, aiResponse]);
      setPrompt('');
    } catch (err: any) {
      setError(err?.message || 'Error enviando mensaje');
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-16 xl:grid-cols-[320px_1fr]">
        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Conversaciones</h1>
          </div>
          <div className="space-y-3">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setSelected(conversation)}
                className={`w-full rounded-2xl border px-4 py-4 text-left transition ${selected?.id === conversation.id ? 'border-brand-500 bg-slate-950' : 'border-slate-800 bg-slate-900/70 hover:border-slate-600'}`}
              >
                <p className="font-semibold">{conversation.title}</p>
                <p className="mt-2 text-sm text-slate-500">{new Date(conversation.updatedAt).toLocaleString()}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          {!selected ? (
            <div className="flex min-h-[360px] items-center justify-center text-slate-500">
              Selecciona una conversación para comenzar.
            </div>
          ) : (
            <div className="flex h-full flex-col">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{selected.title}</h2>
                  <p className="text-sm text-slate-400">Estado: {selected.status}</p>
                </div>
              </div>
              <div className="mb-4 flex-1 space-y-4 overflow-y-auto rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                {messages.map((message) => (
                  <div key={message.id} className={`rounded-2xl p-4 ${message.sender === 'assistant' ? 'bg-slate-800 text-slate-100' : 'bg-slate-900 text-slate-200'}`}>
                    <p className="text-sm text-slate-400">{message.sender}</p>
                    <p className="mt-2 text-sm leading-6">{message.content}</p>
                  </div>
                ))}
              </div>
              <div className="mt-auto">
                <textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  rows={4}
                  placeholder="Escribe un mensaje..."
                  className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-white outline-none focus:border-brand-500"
                />
                <div className="mt-4 flex items-center justify-between gap-4">
                  <button onClick={handleSend} className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-400">
                    Enviar y procesar con IA
                  </button>
                  {error && <span className="text-sm text-red-400">{error}</span>}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
