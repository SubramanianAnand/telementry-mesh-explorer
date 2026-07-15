import { NodeDetail } from '../data/types'
import { categoryStyle } from './CustomNode'

interface Props {
  detail: NodeDetail | null
  onClose: () => void
}

export default function SidePanel({ detail, onClose }: Props) {
  return (
    <div
      className="absolute top-0 right-0 h-full z-20 bg-panel border-l border-panelLine transition-transform duration-200 ease-out overflow-y-auto"
      style={{
        width: 340,
        transform: detail ? 'translateX(0)' : 'translateX(100%)',
        boxShadow: detail ? '-12px 0 32px rgba(0,0,0,0.35)' : 'none'
      }}
    >
      {detail && (
        <div className="p-6">
          <button onClick={onClose} className="text-slate hover:text-offwhite text-sm font-mono mb-6">
            ✕ close
          </button>
          <div
            className="font-mono text-[10px] uppercase tracking-wider mb-2"
            style={{ color: categoryStyle[detail.category].dot }}
          >
            {categoryStyle[detail.category].text}
          </div>
          <h2 className="font-display text-xl text-offwhite leading-tight mb-4">{detail.label}</h2>
          <p className="text-mist text-sm leading-relaxed mb-5">{detail.purpose}</p>

          <div className="mb-5">
            <div className="text-offwhite text-xs font-semibold uppercase tracking-wider mb-2">Responsibilities</div>
            <ul className="space-y-1.5">
              {detail.responsibilities.map((r) => (
                <li key={r} className="text-sm text-mist flex gap-2">
                  <span style={{ color: categoryStyle[detail.category].dot }}>›</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {detail.tech && detail.tech.length > 0 && (
            <div className="mb-5">
              <div className="text-offwhite text-xs font-semibold uppercase tracking-wider mb-2">Technology</div>
              <div className="flex flex-wrap gap-1.5">
                {detail.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2 py-1 rounded-md border"
                    style={{ borderColor: '#232C3D', color: '#EDF0F5', background: '#0B0E14' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {detail.note && (
            <div className="mt-6 pt-4 border-t border-panelLine">
              <p className="text-xs text-slate leading-relaxed">{detail.note}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
