import { ProfileId, ProfileMeta } from '../data/types'

interface Props {
  profiles: ProfileMeta[]
  active: ProfileId
  onSelect: (id: ProfileId) => void
  query: string
  onQuery: (q: string) => void
}

export default function Toolbar({ profiles, active, onSelect, query, onQuery }: Props) {
  const activeMeta = profiles.find((p) => p.id === active)!
  return (
    <div className="absolute top-0 left-0 right-0 z-10 px-6 pt-5 pb-4 flex flex-col gap-3 pointer-events-none">
      <div className="flex items-start justify-between pointer-events-auto">
        <div>
          <div className="font-mono text-[11px] tracking-[0.2em] text-cyan uppercase">Observability Data Mesh</div>
          <h1 className="font-display text-2xl text-offwhite mt-0.5">Architecture Explorer</h1>
          <p className="text-mist text-sm mt-1 max-w-md">{activeMeta.blurb}</p>
        </div>
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search a node…"
          className="bg-panel border border-panelLine rounded-lg px-3 py-2 text-sm text-offwhite placeholder:text-slate font-body focus:outline-none focus:border-cyan w-56"
        />
      </div>
      <div className="flex gap-2 pointer-events-auto">
        {profiles.map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className="px-3.5 py-1.5 rounded-full text-sm font-body border transition-colors"
            style={
              p.id === active
                ? { background: '#4FD1C5', borderColor: '#4FD1C5', color: '#0B0E14', fontWeight: 600 }
                : { background: 'transparent', borderColor: '#232C3D', color: '#8792A2' }
            }
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  )
}
