import { useEffect, useMemo, useState } from 'react'
import './Pokedex.css'
import type { Berry } from '../../utils/types/pokedex.type'
import Card from '../Card/Card'
import { fetchAllBerries } from '../../utils/functions/fetch-all-berries'
import VerticalSlider from '../Silder/Slider'

const RASPBERRY_ICON = 'https://logowik.com/content/uploads/images/346_raspberry_pi_logo.jpg'

function titleCase(s: string) {
  return s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function useDebouncedValue<T>(value: T, delay = 500) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

function Pokedex() {
  const [berries, setBerries] = useState<Berry[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const [selectedFirmness, setSelectedFirmness] = useState<string | 'all'>('all')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search, 700)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const data = await fetchAllBerries()
        if (mounted) setBerries(data)
      } catch (e: unknown) {
        setError((e as { message: string })?.message ?? 'Unknown error')
      } finally {
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const firmnesses = useMemo(() => {
    if (!berries) return {}
    return Object.fromEntries([
      ...new Set(berries.map((b) => b.firmness?.name).filter(Boolean))
    ]
      .map(item => [item, item]));
  }, [berries])

  const filtered = useMemo(() => {
    if (!berries) return [] as Berry[]
    let out = berries
    if (selectedFirmness !== 'all') {
      out = out.filter((b) => b.firmness?.name === selectedFirmness)
    }
    const q = debouncedSearch.trim().toLowerCase()
    if (q) out = out.filter((b) => b.name.includes(q))
    return out
  }, [berries, selectedFirmness, debouncedSearch])

  if (loading) return <div className="loading">Loading berries…</div>
  if (error) return <div className="error">{error}</div>
  if (!berries) return null

  return (
    <div className="app-container">
      <div className="layout">
        <VerticalSlider existingLabels={firmnesses} onChange={setSelectedFirmness} />
        <main className="berries">
          <div className="search">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name…"
            />
          </div>

          <div className="list">
            {filtered.length === 0 && <div>No berries match your filters.</div>}

            {filtered.map((b) => (
              <Card key={b.id} titleCase={titleCase} RASPBERRY_ICON={RASPBERRY_ICON} berry={b} />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Pokedex
