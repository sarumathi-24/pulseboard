import { useState } from 'react'
import PulseCard from './components/PulseCard.jsx'

const moods = [
  { label: 'Happy', emoji: '😊', tone: 'from-emerald-100 to-sky-100' },
  { label: 'Sleepy', emoji: '😴', tone: 'from-indigo-100 to-slate-100' },
  { label: 'Fired Up', emoji: '🔥', tone: 'from-orange-100 to-rose-100' },
  { label: 'Cool', emoji: '😎', tone: 'from-cyan-100 to-lime-100' },
]

function ProgressBar({ label, value, colorClass }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-white/70">
        <div
          className={`h-full rounded-full ${colorClass} transition-all duration-500`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  )
}

function App() {
  const [moodIndex, setMoodIndex] = useState(0)
  const [energy, setEnergy] = useState(65)
  const [force, setForce] = useState(72)

  const currentMood = moods[moodIndex]
  const energyMessage =
    energy >= 70
      ? 'High energy today. Use it for your most important task.'
      : 'Low energy mode. Pick one small task and move slowly.'

  function changeMood() {
    setMoodIndex((moodIndex + 1) % moods.length)
  }

  function increaseEnergy() {
    setEnergy(Math.min(energy + 10, 100))
  }

  function decreaseEnergy() {
    setEnergy(Math.max(energy - 10, 0))
  }

  function boostForce() {
    setForce(Math.min(force + 8, 100))
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#d9f99d,transparent_30%),linear-gradient(135deg,#f8fafc,#e0f2fe_55%,#fef3c7)] px-5 py-8 text-slate-900">
      <section className="mx-auto max-w-6xl animate-fade-in">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-teal-700">
              Daily Pulse
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
              Mood, energy, and focus board
            </h1>
          </div>

          <div
            className={`rounded-full px-5 py-3 text-sm font-bold shadow-lg ${energy >= 70 ? 'bg-emerald-500 text-white' : 'bg-amber-300 text-amber-950'}`}
          >
            {energy >= 70 ? 'Ready to win the day' : 'Gentle pace today'}
          </div>
        </div>

        <section className="grid gap-5 md:grid-cols-3">
          <PulseCard
            title="Current Mood"
            value={currentMood.label}
            emoji={currentMood.emoji}
            tone={currentMood.tone}
          >
            <div className="flex flex-wrap gap-2">
              {moods.map((mood, index) => (
                <button
                  key={mood.label}
                  type="button"
                  onClick={() => setMoodIndex(index)}
                  className={`rounded-full px-4 py-2 text-xl shadow-sm transition hover:-translate-y-0.5 ${
                    moodIndex === index
                      ? 'bg-slate-950 text-white'
                      : 'bg-white/70 text-slate-800 hover:bg-white'
                  }`}
                >
                  {mood.emoji}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={changeMood}
              className="mt-4 w-full rounded-xl bg-slate-950 px-4 py-3 font-bold text-white transition hover:bg-slate-800"
            >
              Change Mood
            </button>
          </PulseCard>

          <PulseCard
            title="Energy Level"
            value={`${energy}%`}
            emoji={energy >= 70 ? '⚡' : '🌙'}
            tone={energy >= 7 ? 'from-rose-100 to-orange-100' : 'from-slate-100 to-blue-100'}
          >
            <ProgressBar
              label="Energy"
              value={energy}
              colorClass={energy >= 70 ? 'bg-orange-500' : 'bg-sky-500'}
            />

            <p className="mt-4 min-h-12 text-sm font-medium text-slate-700">
              {energyMessage}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={decreaseEnergy}
                className="rounded-xl bg-white/75 px-4 py-3 font-bold text-slate-800 transition hover:bg-white"
              >
                Lower
              </button>
              <button
                type="button"
                onClick={increaseEnergy}
                className="rounded-xl bg-slate-950 px-4 py-3 font-bold text-white transition hover:bg-slate-800"
              >
                Boost
              </button>
            </div>
          </PulseCard>

          <PulseCard
            title="Focus Force"
            value={`${force}%`}
            emoji={force >= 75 ? '🎯' : '🧠'}
            tone="from-violet-100 to-emerald-100"
          >
            <ProgressBar label="Force" value={force} colorClass="bg-teal-500" />

            <p className="mt-4 min-h-12 text-sm font-medium text-slate-700">
              {force >= 80
                ? 'Deep work mode is active.'
                : 'One more boost can sharpen your focus.'}
            </p>

            <button
              type="button"
              onClick={boostForce}
              className="mt-4 w-full rounded-xl bg-teal-600 px-4 py-3 font-bold text-white transition hover:bg-teal-700"
            >
              Add Focus
            </button>
          </PulseCard>
        </section>
      </section>
    </main>
  )
}

export default App
