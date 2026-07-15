export type Category =
  | 'ingest'      // applications, sdk, collectors
  | 'stream'      // kafka, flink, stream workers
  | 'storage'     // clickhouse, iceberg, minio
  | 'governance'  // quarkus, metadata, RBAC
  | 'security'    // keycloak, oidc
  | 'platform'    // ci/cd, helm, argo
  | 'surface'     // react ui, apis, ai

export interface NodeDetail {
  id: string
  label: string
  category: Category
  purpose: string
  responsibilities: string[]
  tech?: string[]
  note?: string
}

export type ProfileId = 'overview' | 'smb' | 'enterprise' | 'datamesh'

export interface ProfileMeta {
  id: ProfileId
  label: string
  blurb: string
}
