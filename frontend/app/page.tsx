import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-10 shadow-2xl shadow-slate-950/50 backdrop-blur">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="rounded-full bg-brand-500/10 px-4 py-1 text-sm uppercase tracking-[0.2em] text-brand-200">
                SaaS Chatbot Empresarial
              </span>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white">Automatiza tu atención con IA y WhatsApp Business</h1>
              <p className="mt-6 max-w-2xl text-slate-300">
                Plataforma modular multiempresa para chatbots, CRM básico, métricas y chat en tiempo real. Listo para conectar tu negocio con clientes en WhatsApp, web e Instagram.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/login" className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">
                  Iniciar sesión
                </Link>
                <Link href="/register" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950/80 px-6 py-3 text-sm text-slate-300 transition hover:border-slate-500">
                  Regístrate gratis
                </Link>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-900 p-8 shadow-xl shadow-slate-950/50">
              <div className="space-y-4">
                <div className="rounded-3xl bg-slate-950/70 p-6">
                  <h2 className="text-xl font-semibold text-white">Panel de control</h2>
                  <p className="mt-2 text-slate-400">Métricas, conversaciones, clientes y configuración todo en un solo lugar.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/50 p-5">
                    <p className="text-sm text-slate-400">Conversaciones activas</p>
                    <p className="mt-3 text-3xl font-semibold">18</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/50 p-5">
                    <p className="text-sm text-slate-400">Leads generados</p>
                    <p className="mt-3 text-3xl font-semibold">122</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-slate-800 bg-slate-950/80 px-6 py-20 text-slate-200">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold text-white">Funcionalidades principales</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              { title: 'WhatsApp Business', description: 'Conecta tu número, envía mensajes y recibe conversaciones en tiempo real.' },
              { title: 'Chatbot IA', description: 'Respuestas humanas con contexto, intención y tono configurables.' },
              { title: 'Panel Administrativo', description: 'Dashboard moderno con métricas, chats activos, CRM y configuración.' },
            ].map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/40">
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-4 text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
