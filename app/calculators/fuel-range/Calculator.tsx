'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

type Terrain = 'road' | 'packed' | 'deep' | 'whiteout'

const TERRAIN: Record<Terrain, { label: string; factor: number; note: string }> = {
  road: { label: 'Plowed road', factor: 1, note: 'Clear asphalt or hard-packed main road' },
  packed: { label: 'Packed snow', factor: 0.85, note: 'Normal winter road with tire tracks' },
  deep: { label: 'Deep snow', factor: 0.65, note: 'Off the main road, unplowed or drifted' },
  whiteout: { label: 'Whiteout', factor: 0.55, note: 'Crawling speed, headlights, low visibility' },
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

export default function Calculator() {
  const [tankL, setTankL] = useState(60)
  const [fillPct, setFillPct] = useState(75)
  const [baseKmPerL, setBaseKmPerL] = useState(0.6)
  const [cargoKg, setCargoKg] = useState(250)
  const [terrain, setTerrain] = useState<Terrain>('packed')
  const [reservePct, setReservePct] = useState(15)
  const [legKm, setLegKm] = useState(25)

  const result = useMemo(() => {
    const tank = clamp(tankL, 1, 400)
    const fill = clamp(fillPct, 0, 100) / 100
    const base = clamp(baseKmPerL, 0.05, 5)
    const cargo = clamp(cargoKg, 0, 2000)
    const reserve = clamp(reservePct, 0, 60) / 100
    const leg = clamp(legKm, 0, 200)
    const factor = TERRAIN[terrain].factor

    // Estimate only: a linear load penalty capped at -45%, then a terrain multiplier.
    const loadFactor = Math.max(0.55, 1 - (cargo / 1200) * 0.45)
    const liters = tank * fill
    const kmPerL = base * loadFactor * factor
    const fullRange = liters * kmPerL
    const safeRange = fullRange * (1 - reserve)
    const litersForLeg = leg / kmPerL
    const litersWithReserve = litersForLeg / (1 - reserve)
    const deficit = Math.max(0, litersWithReserve - liters)
    const cans = Math.ceil(deficit / 20)
    const oneCanKm = 20 * kmPerL

    return {
      tank,
      liters,
      loadFactor,
      kmPerL,
      fullRange,
      safeRange,
      litersForLeg,
      litersWithReserve,
      deficit,
      cans,
      oneCanKm,
      leg,
      reservePct: reserve * 100,
      terrainNote: TERRAIN[terrain].note,
      ok: safeRange >= leg,
    }
  }, [tankL, fillPct, baseKmPerL, cargoKg, terrain, reservePct, legKm])

  const field =
    'w-full rounded-md border border-[var(--dark-5)] bg-[var(--dark-1)] px-3 py-2 text-sm text-[var(--grey-1)] outline-none focus:border-[var(--accent-main)]'

  const numberField = (
    value: number,
    set: (n: number) => void,
    label: string,
    step = 1,
    min = 0,
    max = 2000,
    suffix?: string,
  ) => (
    <label className="block space-y-1.5">
      <span className="flex items-baseline justify-between gap-2 text-sm font-medium text-[var(--grey-1)]">
        {label}
        {suffix ? <span className="text-xs font-normal text-[var(--grey-2)]">{suffix}</span> : null}
      </span>
      <input
        type="number"
        value={value}
        step={step}
        min={min}
        max={max}
        onChange={(e) => set(Number(e.target.value))}
        className={field}
      />
    </label>
  )

  return (
    <main className="page-container max-w-5xl">
      <header className="mb-8 space-y-3">
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent-main)]">Tool</p>
        <h1 className="text-2xl font-bold text-[var(--grey-1)] md:text-3xl">
          Arctic Drive Fuel Range Calculator
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--grey-2)] md:text-base">
          Estimate how far your truck will go with the load you are carrying, then check whether the next leg
          needs a jerrycan. Every number is transparent: change the inputs to match your truck and driving.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <section className="space-y-4 rounded-xl border border-[var(--dark-5)] bg-[var(--dark-2)] p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {numberField(tankL, setTankL, 'Tank size', 1, 1, 400, 'liters')}
            {numberField(fillPct, setFillPct, 'Fuel in tank', 5, 0, 100, '%')}
            {numberField(baseKmPerL, setBaseKmPerL, 'Base economy', 0.05, 0.05, 5, 'km/L')}
            {numberField(cargoKg, setCargoKg, 'Cargo weight', 25, 0, 2000, 'kg')}
          </div>

          <label className="block space-y-1.5">
            <span className="flex items-baseline justify-between gap-2 text-sm font-medium text-[var(--grey-1)]">
              Reserve
              <span className="text-xs font-normal text-[var(--grey-2)]">never plan to burn this</span>
            </span>
            <input
              type="range"
              min={5}
              max={40}
              step={5}
              value={reservePct}
              onChange={(e) => setReservePct(Number(e.target.value))}
              className="w-full accent-[var(--accent-main)]"
            />
            <span className="text-xs text-[var(--grey-2)]">{reservePct}% of the tank held back</span>
          </label>

          <div className="space-y-2">
            <span className="text-sm font-medium text-[var(--grey-1)]">Road condition</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {(Object.keys(TERRAIN) as Terrain[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTerrain(key)}
                  aria-pressed={terrain === key}
                  className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                    terrain === key
                      ? 'border-[var(--accent-main)] bg-[var(--dark-3)] text-[var(--grey-1)]'
                      : 'border-[var(--dark-5)] text-[var(--grey-2)] hover:border-[var(--dark-6)]'
                  }`}
                >
                  <span className="block font-medium">{TERRAIN[key].label}</span>
                  <span className="mt-0.5 block text-[var(--grey-3)]">{TERRAIN[key].note}</span>
                </button>
              ))}
            </div>
          </div>

          {numberField(legKm, setLegKm, 'Next leg', 1, 0, 200, 'km')}

          <p className="text-xs leading-relaxed text-[var(--grey-3)]">
            Defaults use 60 L and 0.6 km/L as a launch-window reference, not a promise about every vehicle.
            The load penalty is a linear estimate capped at 45%; the terrain multipliers are heuristics. Treat
            the result as a planning margin, then verify with your own fuel gauge.
          </p>
        </section>

        <section className="space-y-4">
          <div className="rounded-xl border border-[var(--accent2-border)] bg-[var(--accent2-soft)] p-5">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent2-main)]">
              Safe range after reserve
            </div>
            <div className="mt-1 text-4xl font-bold text-[var(--grey-1)]">
              {result.safeRange.toFixed(1)} <span className="text-lg font-medium">km</span>
            </div>
            <div className="mt-2 text-sm text-[var(--grey-2)]">
              {result.ok
                ? `Covers the ${result.leg.toFixed(0)} km leg with ${(result.safeRange - result.leg).toFixed(1)} km spare.`
                : `Short by ${(result.leg - result.safeRange).toFixed(1)} km. Add ${result.cans} jerrycan${result.cans === 1 ? '' : 's'} or shorten the leg.`}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[var(--dark-5)] bg-[var(--dark-2)] p-4">
              <div className="text-xs uppercase tracking-wider text-[var(--grey-3)]">Full tank</div>
              <div className="mt-1 text-xl font-semibold text-[var(--grey-1)]">{result.fullRange.toFixed(1)} km</div>
              <div className="mt-1 text-xs text-[var(--grey-2)]">{result.liters.toFixed(1)} L usable</div>
            </div>
            <div className="rounded-lg border border-[var(--dark-5)] bg-[var(--dark-2)] p-4">
              <div className="text-xs uppercase tracking-wider text-[var(--grey-3)]">Economy now</div>
              <div className="mt-1 text-xl font-semibold text-[var(--grey-1)]">{result.kmPerL.toFixed(2)} km/L</div>
              <div className="mt-1 text-xs text-[var(--grey-2)]">
                Load factor {(result.loadFactor * 100).toFixed(0)}%
              </div>
            </div>
            <div className="rounded-lg border border-[var(--dark-5)] bg-[var(--dark-2)] p-4">
              <div className="text-xs uppercase tracking-wider text-[var(--grey-3)]">One 20 L can</div>
              <div className="mt-1 text-xl font-semibold text-[var(--grey-1)]">{result.oneCanKm.toFixed(1)} km</div>
              <div className="mt-1 text-xs text-[var(--grey-2)]">After the same load and terrain</div>
            </div>
            <div className="rounded-lg border border-[var(--dark-5)] bg-[var(--dark-2)] p-4">
              <div className="text-xs uppercase tracking-wider text-[var(--grey-3)]">Leg needs</div>
              <div className="mt-1 text-xl font-semibold text-[var(--grey-1)]">
                {result.litersWithReserve.toFixed(1)} L
              </div>
              <div className="mt-1 text-xs text-[var(--grey-2)]">Including a {result.reservePct.toFixed(0)}% reserve</div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--dark-5)] bg-[var(--dark-2)] p-4 text-sm leading-relaxed text-[var(--grey-2)]">
            <div className="mb-2 text-xs uppercase tracking-wider text-[var(--grey-3)]">Breakdown</div>
            <p>
              {result.tank.toFixed(0)} L tank × {fillPct}% = {result.liters.toFixed(1)} L. Economy{' '}
              {baseKmPerL.toFixed(2)} km/L × load {(result.loadFactor * 100).toFixed(0)}% × terrain{' '}
              {(TERRAIN[terrain].factor * 100).toFixed(0)}% = {result.kmPerL.toFixed(2)} km/L.
            </p>
            <p className="mt-2">
              Full range {result.fullRange.toFixed(1)} km; reserve {result.reservePct.toFixed(0)}% leaves{' '}
              {result.safeRange.toFixed(1)} km. Deficit for this leg: {result.deficit.toFixed(1)} L, or{' '}
              {result.cans} can{result.cans === 1 ? '' : 's'}.
            </p>
          </div>

          <p className="text-xs leading-relaxed text-[var(--grey-3)]">
            Planning a run? Read the{' '}
            <Link href="/guides/hauling-and-fuel" className="text-[var(--accent-main)] underline underline-offset-4">
              hauling and fuel guide
            </Link>{' '}
            for weight distribution, or the{' '}
            <Link href="/guides/route-reading" className="text-[var(--accent-main)] underline underline-offset-4">
              route reading guide
            </Link>{' '}
            for fuel-stop spacing.
          </p>
        </section>
      </div>
    </main>
  )
}
