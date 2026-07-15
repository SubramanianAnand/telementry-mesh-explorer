import { NodeDetail } from './types'

export const details: Record<string, NodeDetail> = {
  applications: {
    id: 'applications',
    label: 'Applications',
    category: 'ingest',
    purpose: 'Services and workloads instrumented for telemetry — the source of every trace, metric, and log the platform ever sees.',
    responsibilities: ['Emit traces, metrics, logs', 'Run OpenTelemetry SDKs', 'Carry service/resource attributes'],
    tech: ['OpenTelemetry SDKs']
  },
  otel_sdk: {
    id: 'otel_sdk',
    label: 'OpenTelemetry SDKs',
    category: 'ingest',
    purpose: 'Vendor-neutral instrumentation layer so no application code is locked to a specific backend.',
    responsibilities: ['Auto + manual instrumentation', 'Context propagation', 'OTLP export'],
    tech: ['OpenTelemetry']
  },
  otel_collector: {
    id: 'otel_collector',
    label: 'OpenTelemetry Collectors',
    category: 'ingest',
    purpose: 'First platform-owned hop: normalizes, enriches and protects downstream systems from raw traffic spikes.',
    responsibilities: ['OTLP ingestion', 'Batching & retries', 'Sampling', 'Kubernetes enrichment', 'Buffering', 'Metadata normalization'],
    tech: ['batch', 'memory_limiter', 'k8sattributes', 'resource', 'tail_sampling']
  },
  ingestion_layer: {
    id: 'ingestion_layer',
    label: 'Telemetry Ingestion Layer',
    category: 'ingest',
    purpose: 'Go-based receivers that terminate OTLP traffic and hand it to the streaming backbone.',
    responsibilities: ['OTLP receivers', 'Ingestion APIs', 'gRPC-first internal contracts', 'Stateless & horizontally scalable'],
    tech: ['Go']
  },
  streaming_backbone: {
    id: 'streaming_backbone',
    label: 'Streaming Backbone',
    category: 'stream',
    purpose: 'Central event bus decoupling producers from processors, enabling replay and independent scaling.',
    responsibilities: ['Decoupling', 'Replay support', 'Event buffering', 'Async processing'],
    tech: ['Kafka (Enterprise)', 'Redpanda / Kafka (SMB)'],
    note: 'Topics: telemetry.traces · telemetry.metrics · telemetry.logs · payments.latency · payments.errors · platform.deployments · platform.cluster.health · security.auth.events'
  },
  realtime_processing: {
    id: 'realtime_processing',
    label: 'Realtime Processing Layer',
    category: 'stream',
    purpose: 'Streaming compute that turns raw telemetry into aggregates, correlations, topology and alerts.',
    responsibilities: ['Metrics aggregation', 'Trace/log correlation', 'Topology generation', 'Alert processing', 'Stream publishing'],
    tech: ['Go stream workers (SMB)', 'Apache Flink (Enterprise)']
  },
  storage_layer: {
    id: 'storage_layer',
    label: 'Telemetry Storage Layer',
    category: 'storage',
    purpose: 'Storage-abstracted persistence (a single TelemetryStore interface) so no backend is a hard dependency.',
    responsibilities: ['Hot: realtime analytics', 'Warm: high-scale analytics', 'Cold: long-term lakehouse retention'],
    tech: ['ClickHouse', 'ClickHouse Cluster', 'Iceberg + S3/MinIO']
  },
  federated_query: {
    id: 'federated_query',
    label: 'Federated Query Layer',
    category: 'storage',
    purpose: 'Cross-domain SQL across hot, warm and cold storage plus external business data — enterprise tier only.',
    responsibilities: ['Federated SQL', 'Cross-domain analytics', 'Telemetry + business joins', 'BI integrations'],
    tech: ['Trino']
  },
  governance: {
    id: 'governance',
    label: 'Governance & Metadata',
    category: 'governance',
    purpose: 'Control plane for who can see what — tenants, ownership, quotas and API governance.',
    responsibilities: ['RBAC', 'Tenants', 'Dashboard management', 'Metadata APIs', 'Data product ownership', 'Quotas', 'API governance'],
    tech: ['Quarkus', 'PostgreSQL'],
    note: 'Unity Catalog / advanced lineage are optional enterprise add-ons, not mandatory at launch.'
  },
  visualization: {
    id: 'visualization',
    label: 'Visualization / APIs / AI',
    category: 'surface',
    purpose: 'The layer people and other systems actually touch: dashboards, explorers, and eventually AI-assisted RCA.',
    responsibilities: ['Dashboards', 'Topology graphs', 'Trace / metrics / log explorers', 'Alert center', 'Domain product views', 'AI/ML insights (roadmap)'],
    tech: ['React + TypeScript', 'Apache ECharts', 'Cytoscape.js']
  },

  // SMB profile specific
  smb_kafka: {
    id: 'smb_kafka',
    label: 'Kafka / Redpanda',
    category: 'stream',
    purpose: 'Lightweight streaming backbone sized for 1–5 clusters and cost-sensitive teams.',
    responsibilities: ['Small-footprint event bus', 'Decoupling ingestion from processing'],
    tech: ['Kafka or Redpanda']
  },
  smb_go: {
    id: 'smb_go',
    label: 'Go Processing Services',
    category: 'stream',
    purpose: 'Stateless Go services handling ingestion, aggregation and realtime analytics without a heavy compute engine.',
    responsibilities: ['Stream workers', 'Topology workers', 'Alert processors'],
    tech: ['Go']
  },
  smb_clickhouse: {
    id: 'smb_clickhouse',
    label: 'ClickHouse',
    category: 'storage',
    purpose: 'Single realtime OLAP store — no hot/warm/cold split needed at SMB scale.',
    responsibilities: ['Columnar realtime analytics', 'Fast aggregations'],
    tech: ['ClickHouse'],
    note: 'Target: 1 CPU / 2GB RAM'
  },
  smb_quarkus: {
    id: 'smb_quarkus',
    label: 'Quarkus APIs',
    category: 'governance',
    purpose: 'Handles governance directly — no separate catalog service required at this scale.',
    responsibilities: ['RBAC', 'Tenants', 'Metadata', 'Dashboard ownership'],
    tech: ['Quarkus']
  },
  smb_react: {
    id: 'smb_react',
    label: 'React UI',
    category: 'surface',
    purpose: 'Same visualization layer as enterprise — the UI does not change as the platform scales underneath it.',
    responsibilities: ['Dashboards', 'Explorers', 'Topology views'],
    tech: ['React + TypeScript']
  },

  // Enterprise profile specific
  ent_agent_collectors: {
    id: 'ent_agent_collectors',
    label: 'OTel Agent Collectors',
    category: 'ingest',
    purpose: 'Node/sidecar-level collectors that keep enrichment close to the workload before fan-in.',
    responsibilities: ['Local buffering', 'Kubernetes enrichment', 'First-hop batching'],
    tech: ['OpenTelemetry Collector']
  },
  ent_gateway_collectors: {
    id: 'ent_gateway_collectors',
    label: 'Gateway Collectors',
    category: 'ingest',
    purpose: 'Aggregation tier that fans traffic in from many agents before it hits Kafka, absorbing multi-region scale.',
    responsibilities: ['Tail sampling', 'Cross-cluster aggregation', 'Backpressure protection'],
    tech: ['OpenTelemetry Collector']
  },
  ent_kafka_cluster: {
    id: 'ent_kafka_cluster',
    label: 'Kafka Cluster',
    category: 'stream',
    purpose: 'HA streaming backbone sized for large, multi-region telemetry volumes with replay guarantees.',
    responsibilities: ['Telemetry backbone', 'Domain topic ownership', 'Replay support'],
    tech: ['Kafka']
  },
  ent_flink: {
    id: 'ent_flink',
    label: 'Flink Streaming Analytics',
    category: 'stream',
    purpose: 'Stateful stream processing for joins and realtime intelligence that simple workers can\u2019t express.',
    responsibilities: ['Streaming joins', 'Realtime SLOs', 'Anomaly detection', 'AI feature pipelines', 'Topology inference', 'Deployment impact analysis'],
    tech: ['Apache Flink']
  },
  ent_clickhouse_cluster: {
    id: 'ent_clickhouse_cluster',
    label: 'ClickHouse Cluster (Hot)',
    category: 'storage',
    purpose: 'Clustered hot/warm analytics store for high-cardinality, high-volume realtime queries.',
    responsibilities: ['Hot + warm analytics', 'High-scale aggregation'],
    tech: ['ClickHouse Cluster']
  },
  ent_iceberg: {
    id: 'ent_iceberg',
    label: 'Iceberg Lakehouse (Cold)',
    category: 'storage',
    purpose: 'Low-cost, schema-evolving cold storage for long retention, AI training data and archival.',
    responsibilities: ['Historical retention', 'AI training datasets', 'Low-cost archival', 'Schema evolution'],
    tech: ['Apache Iceberg', 'S3 / MinIO']
  },
  ent_trino: {
    id: 'ent_trino',
    label: 'Trino Federated Queries',
    category: 'storage',
    purpose: 'One SQL surface across ClickHouse and Iceberg (and business systems) without moving data.',
    responsibilities: ['Federated SQL', 'ClickHouse + Iceberg connectors', 'Cross-domain joins'],
    tech: ['Trino']
  },
  ent_quarkus: {
    id: 'ent_quarkus',
    label: 'Quarkus Governance APIs',
    category: 'governance',
    purpose: 'Same control plane as SMB, expanded with lineage, quotas and a data-product registry.',
    responsibilities: ['RBAC', 'Lineage metadata', 'Quotas', 'Product registry'],
    tech: ['Quarkus'],
    note: 'Optional: Unity Catalog for advanced lakehouse governance'
  },
  ent_react: {
    id: 'ent_react',
    label: 'React UI / APIs / AI',
    category: 'surface',
    purpose: 'Same UI shell as SMB, now backed by federated queries and (roadmap) AI-driven root cause analysis.',
    responsibilities: ['Dashboards', 'Domain product views', 'AI RCA (roadmap)'],
    tech: ['React + TypeScript']
  },

  // Data mesh domain products
  dm_payments: {
    id: 'dm_payments',
    label: 'Payments',
    category: 'governance',
    purpose: 'Domain-owned data product: payment latency and error telemetry, owned by the payments team.',
    responsibilities: ['payment latency', 'payment errors'],
    tech: ['Kafka topics: payments.latency, payments.errors']
  },
  dm_infra: {
    id: 'dm_infra',
    label: 'Infra',
    category: 'governance',
    purpose: 'Domain-owned data product for cluster and node health signals.',
    responsibilities: ['node health'],
  },
  dm_platform: {
    id: 'dm_platform',
    label: 'Platform',
    category: 'governance',
    purpose: 'Domain-owned data product tracking deployments and cluster-level platform events.',
    responsibilities: ['deployment events'],
    tech: ['Kafka topics: platform.deployments, platform.cluster.health']
  },
  dm_security: {
    id: 'dm_security',
    label: 'Security',
    category: 'security',
    purpose: 'Domain-owned data product for authentication anomaly streams, owned by the security team.',
    responsibilities: ['auth anomaly streams'],
    tech: ['Kafka topic: security.auth.events']
  },
  dm_sre: {
    id: 'dm_sre',
    label: 'SRE',
    category: 'governance',
    purpose: 'Domain-owned data product for SLO events consumed across the organization.',
    responsibilities: ['SLO events'],
  }
}
