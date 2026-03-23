import { useState } from 'react';
import { PageHeader } from '../../components/common/PageHeader';
import { usePlatformStore } from '../../store/usePlatformStore';

export const SettingsPage = () => {
  const { deepseekBaseUrl, deepseekModel, mockMode, updateSettings } = usePlatformStore();
  const [form, setForm] = useState({ deepseekBaseUrl, deepseekModel, mockMode });

  return (
    <section className="space-y-4">
      <PageHeader title="Settings" description="DeepSeek API base URL, model selection, mock/live mode, and feature toggles." />
      <form
        className="card space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          updateSettings(form);
        }}
      >
        <label className="block text-sm">Base URL<input className="mt-1 w-full rounded border border-slate-300 px-3 py-2" value={form.deepseekBaseUrl} onChange={(e) => setForm({ ...form, deepseekBaseUrl: e.target.value })} /></label>
        <label className="block text-sm">Model<input className="mt-1 w-full rounded border border-slate-300 px-3 py-2" value={form.deepseekModel} onChange={(e) => setForm({ ...form, deepseekModel: e.target.value })} /></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.mockMode} onChange={(e) => setForm({ ...form, mockMode: e.target.checked })} />Use mock mode</label>
        <button className="rounded bg-enterprise-700 px-4 py-2 text-sm font-semibold text-white" type="submit">Save Settings</button>
      </form>
    </section>
  );
};
