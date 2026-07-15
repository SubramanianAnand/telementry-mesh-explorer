import { useCallback, useMemo, useState } from 'react'
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Node,
  useEdgesState,
  useNodesState
} from 'reactflow'
import CustomNode, { categoryStyle } from './components/CustomNode'
import Toolbar from './components/Toolbar'
import Legend from './components/Legend'
import SidePanel from './components/SidePanel'
import { getProfileGraph, profileMeta } from './data/profiles'
import { details } from './data/details'
import { ProfileId } from './data/types'

const nodeTypes = { telemetry: CustomNode }

export default function App() {
  const [profile, setProfile] = useState<ProfileId>('overview')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const initial = useMemo(() => getProfileGraph(profile), [profile])
  const [nodes, setNodes, onNodesChange] = useNodesState(initial.nodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initial.edges)

  const handleSelectProfile = useCallback(
    (id: ProfileId) => {
      setProfile(id)
      setSelectedId(null)
      const graph = getProfileGraph(id)
      setNodes(graph.nodes)
      setEdges(graph.edges)
    },
    [setNodes, setEdges]
  )

  const handleQuery = useCallback(
    (q: string) => {
      setQuery(q)
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: {
            ...n.data,
            dimmed: q.trim().length > 0 && !n.data.label.toLowerCase().includes(q.trim().toLowerCase())
          }
        }))
      )
    },
    [setNodes]
  )

  const onNodeClick = useCallback((_: unknown, node: Node) => {
    setSelectedId(node.id)
  }, [])

  const selectedNodes = useMemo(
    () => nodes.map((n) => ({ ...n, selected: n.id === selectedId })),
    [nodes, selectedId]
  )

  const detail = selectedId ? details[selectedId] ?? null : null

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      <ReactFlow
        nodes={selectedNodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={() => setSelectedId(null)}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.25 }}
        proOptions={{ hideAttribution: true }}
        minZoom={0.3}
        maxZoom={1.5}
      >
        <Background variant={BackgroundVariant.Dots} gap={28} size={0} color="transparent" />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={(n) => categoryStyle[(n.data?.category ?? 'ingest') as keyof typeof categoryStyle]?.dot ?? '#4FD1C5'}
          maskColor="rgba(11,14,20,0.75)"
        />
      </ReactFlow>

      <Toolbar profiles={profileMeta} active={profile} onSelect={handleSelectProfile} query={query} onQuery={handleQuery} />
      <Legend />
      <SidePanel detail={detail} onClose={() => setSelectedId(null)} />
    </div>
  )
}
