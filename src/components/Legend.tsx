import { categoryStyle } from './CustomNode'
import { Category } from '../data/types'

const order: Category[] = ['ingest', 'stream', 'storage', 'governance', 'security', 'platform', 'surface']

export default function Legend() {
  const seen = new Set<string>()
  return (
    <div className="absolute bottom-32 left-5 z-10 bg-panel/90 backdrop-blur border border-panelLine rounded-xl px-4 py-3 font-mono text-[11px]">
      <div className="text-mist uppercase tracking-wider mb-2">Legend</div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-1.5">
        {order.map((cat) => {
          if (seen.has(categoryStyle[cat].text)) return null
          seen.add(categoryStyle[cat].text)
          return (
            <div key={cat} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: categoryStyle[cat].dot }} />
              <span className="text-mist">{categoryStyle[cat].text}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
