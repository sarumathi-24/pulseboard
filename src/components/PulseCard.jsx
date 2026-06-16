function PulseCard({ title, value, emoji, tone, children }) {
  return (
    <article
      className={`rounded-2xl border border-white/60 bg-gradient-to-br ${tone} p-6 shadow-xl shadow-slate-900/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-600">
            {title}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950">{value}</h2>
        </div>

        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/70 text-3xl shadow-inner">
          {emoji}
        </span>
      </div>

      <div className="mt-6">{children}</div>
    </article>
  )
}

export default PulseCard
