const steps = [
  { title: 'Basic info', fields: ['Name', 'Email', 'Password', 'Date of birth'] },
  { title: 'Identity & intentions', fields: ['Gender', 'Orientation', 'Pronouns', 'Looking for'] },
  { title: 'Photos & bio', fields: ['Upload photos', 'Bio', 'Prompt 1', 'Prompt 2'] },
  { title: 'Interests & preferences', fields: ['Interests tags', 'Age range', 'Distance', 'Dealbreakers'] },
]

export default function SignupPage() {
  return <main className="ember-shell min-h-screen p-4 md:p-8"><div className="mx-auto max-w-3xl rounded-[1.5rem] border border-white/10 bg-white/80 p-8 shadow-xl dark:bg-[#171717]"><div className="mb-6 flex items-center justify-between"><div><p className="text-sm font-semibold text-rose-600">Create your profile</p><h1 className="text-3xl font-black">4-step signup</h1></div><p className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 dark:bg-rose-500/20 dark:text-rose-100">Step 2 of 4</p></div><div className="mb-8 h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"><div className="h-full w-1/2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500" /></div><div className="grid gap-4 md:grid-cols-2">{steps.map((step) => <div key={step.title} className="rounded-[1rem] border border-zinc-200 p-5 dark:border-zinc-800"><h2 className="text-lg font-bold">{step.title}</h2><ul className="mt-3 space-y-2 text-sm text-zinc-500">{step.fields.map((field) => <li key={field}>• {field}</li>)}</ul></div>)}</div><div className="mt-8 flex justify-between"><button className="rounded-full border px-5 py-3 font-semibold">Back</button><button className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-5 py-3 font-semibold text-white">Next</button></div></div></main>
}
