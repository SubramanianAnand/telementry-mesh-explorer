import { Handle, Position } from 'reactflow'
import { Category } from '../data/types'

export const categoryStyle: Record<Category, { dot: string; ring: string; text: string }> = {
  ingest:     { dot: '#4FD1C5', ring: 'rgba(79,209,197,0.4)',  text: 'Ingest' },
  stream:     { dot: '#8B7FD6', ring: 'rgba(139,127,214,0.4)', text: 'Streaming' },
  storage:    { dot: '#6FCF97', ring: 'rgba(111,207,151,0.4)', text: 'Storage' },
  governance: { dot: '#F5A623', ring: 'rgba(245,166,35,0.4)',  text: 'Governance' },
  security:   { dot: '#E8697D', ring: 'rgba(232,105,125,0.4)', text: 'Security' },
  platform:   { dot: '#5D6B85', ring: 'rgba(93,107,133,0.4)',  text: 'Platform' },
  surface:    { dot: '#4FD1C5', ring: 'rgba(79,209,197,0.4)',  text: 'Surface' }
}

interface Props {
  data: { label: string; category: Category; dimmed?: boolean }
  selected: boolean
}

export default function CustomNode({ data, selected }: Props) {
  const style = categoryStyle[data.category]
  return (
    <div
      className="rounded-xl border font-body text-sm transition-all duration-150 cursor-pointer"
      style={{
        background: '#121826',
        borderColor: selected ? style.dot : '#232C3D',
        boxShadow: selected ? `0 0 0 3px ${style.ring}, 0 8px 20px rgba(0,0,0,0.4)` : '0 4px 12px rgba(0,0,0,0.3)',
        padding: '10px 16px',
        minWidth: 190,
        opacity: data.dimmed ? 0.25 : 1
      }}
    >
      <Handle type="target" position={Position.Top} style={{ background: style.dot, border: 'none', width: 6, height: 6 }} />
      <div className="flex items-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full flex-shrink-0" style={{ background: style.dot }} />
        <span className="text-offwhite font-medium leading-tight">{data.label}</span>
      </div>
      <div className="mt-1 ml-4 font-mono text-[10px] uppercase tracking-wider" style={{ color: style.dot }}>
        {style.text}
      </div>
      <Handle type="source" position={Position.Bottom} style={{ background: style.dot, border: 'none', width: 6, height: 6 }} />
    </div>
  )
}
