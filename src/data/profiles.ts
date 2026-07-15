import { Edge, MarkerType, Node } from 'reactflow'
import { ProfileId, ProfileMeta } from './types'

export const profileMeta: ProfileMeta[] = [
  { id: 'overview', label: 'Platform Overview', blurb: 'The single logical pipeline every deployment shares, top to bottom.' },
  { id: 'smb', label: 'SMB', blurb: '1–5 clusters, cost-sensitive, ~6–8 vCPU / 8–16GB RAM total.' },
  { id: 'enterprise', label: 'Enterprise', blurb: 'Multi-region, high volume, long retention, dedicated SRE teams.' },
  { id: 'datamesh', label: 'Data Mesh', blurb: 'Telemetry re-modeled as domain-owned, governed data products.' }
]

const edgeBase = {
  type: 'smoothstep',
  className: 'active',
  markerEnd: { type: MarkerType.ArrowClosed, color: '#4FD1C5', width: 16, height: 16 }
}

function mk(id: string, label: string, category: string, x: number, y: number): Node {
  return { id, type: 'telemetry', position: { x, y }, data: { label, category } }
}

function ed(id: string, source: string, target: string, label?: string): Edge {
  return { id, source, target, label, ...edgeBase }
}

// ---------- Overview (Level 1 logical pipeline) ----------
const overviewNodes: Node[] = [
  mk('applications', 'Applications', 'ingest', 400, 0),
  mk('otel_sdk', 'OpenTelemetry SDKs', 'ingest', 400, 120),
  mk('otel_collector', 'OpenTelemetry Collectors', 'ingest', 400, 240),
  mk('ingestion_layer', 'Telemetry Ingestion Layer', 'ingest', 400, 360),
  mk('streaming_backbone', 'Streaming Backbone', 'stream', 400, 480),
  mk('realtime_processing', 'Realtime Processing Layer', 'stream', 400, 600),
  mk('storage_layer', 'Telemetry Storage Layer', 'storage', 400, 720),
  mk('federated_query', 'Federated Query Layer', 'storage', 400, 840),
  mk('governance', 'Governance & Metadata', 'governance', 400, 960),
  mk('visualization', 'Visualization / APIs / AI', 'surface', 400, 1080)
]
const overviewEdges: Edge[] = [
  ed('e1', 'applications', 'otel_sdk', 'instrumented code'),
  ed('e2', 'otel_sdk', 'otel_collector', 'OTLP'),
  ed('e3', 'otel_collector', 'ingestion_layer', 'OTLP'),
  ed('e4', 'ingestion_layer', 'streaming_backbone', 'events'),
  ed('e5', 'streaming_backbone', 'realtime_processing', 'topics'),
  ed('e6', 'realtime_processing', 'storage_layer', 'aggregates'),
  ed('e7', 'storage_layer', 'federated_query', 'SQL'),
  ed('e8', 'federated_query', 'governance', 'governed access'),
  ed('e9', 'governance', 'visualization', 'APIs')
]

// ---------- SMB ----------
const smbNodes: Node[] = [
  mk('otel_collector', 'OTel Collectors', 'ingest', 0, 100),
  mk('smb_kafka', 'Kafka / Redpanda', 'stream', 240, 100),
  mk('smb_go', 'Go Services', 'stream', 480, 100),
  mk('smb_clickhouse', 'ClickHouse', 'storage', 720, 100),
  mk('smb_quarkus', 'Quarkus APIs', 'governance', 960, 100),
  mk('smb_react', 'React UI', 'surface', 1200, 100)
]
const smbEdges: Edge[] = [
  ed('s1', 'otel_collector', 'smb_kafka'),
  ed('s2', 'smb_kafka', 'smb_go'),
  ed('s3', 'smb_go', 'smb_clickhouse'),
  ed('s4', 'smb_clickhouse', 'smb_quarkus'),
  ed('s5', 'smb_quarkus', 'smb_react')
]

// ---------- Enterprise ----------
const entNodes: Node[] = [
  mk('ent_agent_collectors', 'OTel Agent Collectors', 'ingest', 0, 0),
  mk('ent_gateway_collectors', 'Gateway Collectors', 'ingest', 240, 0),
  mk('ent_kafka_cluster', 'Kafka Cluster', 'stream', 480, 0),
  mk('ent_flink', 'Flink Streaming Analytics', 'stream', 720, 0),
  mk('ent_clickhouse_cluster', 'ClickHouse Cluster (Hot)', 'storage', 600, 160),
  mk('ent_iceberg', 'Iceberg Lakehouse (Cold)', 'storage', 900, 160),
  mk('ent_trino', 'Trino Federated Queries', 'storage', 750, 300),
  mk('ent_quarkus', 'Quarkus Governance APIs', 'governance', 750, 420),
  mk('ent_react', 'React UI / APIs / AI', 'surface', 750, 540)
]
const entEdges: Edge[] = [
  ed('n1', 'ent_agent_collectors', 'ent_gateway_collectors'),
  ed('n2', 'ent_gateway_collectors', 'ent_kafka_cluster'),
  ed('n3', 'ent_kafka_cluster', 'ent_flink'),
  ed('n4', 'ent_flink', 'ent_clickhouse_cluster', 'hot'),
  ed('n5', 'ent_flink', 'ent_iceberg', 'cold'),
  ed('n6', 'ent_clickhouse_cluster', 'ent_trino'),
  ed('n7', 'ent_iceberg', 'ent_trino'),
  ed('n8', 'ent_trino', 'ent_quarkus'),
  ed('n9', 'ent_quarkus', 'ent_react')
]

// ---------- Data Mesh ----------
const dmNodes: Node[] = [
  mk('streaming_backbone', 'Streaming Backbone', 'stream', 500, 260),
  mk('dm_payments', 'Payments', 'governance', 100, 40),
  mk('dm_infra', 'Infra', 'governance', 380, 0),
  mk('dm_platform', 'Platform', 'governance', 660, 0),
  mk('dm_security', 'Security', 'security', 900, 120),
  mk('dm_sre', 'SRE', 'governance', 500, 480)
]
const dmEdges: Edge[] = [
  ed('d1', 'dm_payments', 'streaming_backbone', 'payments.*'),
  ed('d2', 'dm_infra', 'streaming_backbone'),
  ed('d3', 'dm_platform', 'streaming_backbone', 'platform.*'),
  ed('d4', 'dm_security', 'streaming_backbone', 'security.auth.events'),
  ed('d5', 'streaming_backbone', 'dm_sre', 'SLO events')
]

export function getProfileGraph(id: ProfileId): { nodes: Node[]; edges: Edge[] } {
  switch (id) {
    case 'smb':
      return { nodes: smbNodes, edges: smbEdges }
    case 'enterprise':
      return { nodes: entNodes, edges: entEdges }
    case 'datamesh':
      return { nodes: dmNodes, edges: dmEdges }
    default:
      return { nodes: overviewNodes, edges: overviewEdges }
  }
}
