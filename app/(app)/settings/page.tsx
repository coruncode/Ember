'use client'

import { Section } from '@/components/ui'
import { useApp } from '@/lib/context'

function Toggle({ label, checked, onClick }: { label: string; checked: boolean; onClick: () => void }) {
  return <button onClick={onClick} className="flex items-center justify-between rounded-[1rem] border p-4 text-sm"><span>{label}</span><span className={`rounded-full px-3 py-1 font-semibold ${checked ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200' : 'bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-300'}`}>{checked ? 'On' : 'Off'}</span></button>
}

export default function SettingsPage() {
  const { settings, toggleSetting } = useApp()
  return <div className="grid gap-6 xl:grid-cols-2"><Section title="Privacy & appearance" subtitle="Control who sees you and how Ember feels"><div className="space-y-3"><Toggle label="Show active status" checked={settings.showActiveStatus} onClick={() => toggleSetting('showActiveStatus')} /><Toggle label="Show distance" checked={settings.showDistance} onClick={() => toggleSetting('showDistance')} /><Toggle label="Incognito mode (Premium)" checked={settings.incognitoMode} onClick={() => toggleSetting('incognitoMode')} /><Toggle label="Screenshot notifications" checked={settings.screenshotNotifications} onClick={() => toggleSetting('screenshotNotifications')} /><Toggle label="Location fuzzing" checked={settings.locationFuzzing} onClick={() => toggleSetting('locationFuzzing')} /><Toggle label="Dark mode" checked={settings.darkMode} onClick={() => toggleSetting('darkMode')} /></div></Section><Section title="Security & discovery" subtitle="Sessions, 2FA, and preferences"><div className="space-y-4 text-sm text-zinc-500"><p>Age range: {settings.ageRange[0]}–{settings.ageRange[1]}</p><p>Distance: {settings.distance} miles</p><p>Active sessions: iPhone · Brooklyn, NY · MacBook Pro · New York, NY</p><p>Trusted devices, login history, cache controls, and data download are represented as mock sections in this prototype.</p></div></Section></div>
}
