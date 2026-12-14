import { AppShell } from '@airvault/shared-ui';

export default function App() {
  return (
    <AppShell
      title="AirVault"
      subtitle="Public Website"
      badge="Frontend Shell"
    >
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
        <h2 className="text-xl font-semibold text-white">Welcome to AirVault</h2>
        <p className="mt-2 text-sm text-slate-400">
          Public website scaffold ready with Vite 5.2, React, Tailwind CSS, Axios, and Zustand.
        </p>
      </div>
    </AppShell>
  );
}
