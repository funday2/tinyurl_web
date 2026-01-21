
export interface DomainDetectTask {
    id: number;
    service_provider: number;
    service_provider_name:string;
    scan_gap:number;
    server_group:string;
    is_auto:boolean;
    is_delete_backup:boolean;
    status:number;
    created_at: string;
    updated_at: string;
  }


  export enum TINY_URL_DOMAIN_DETECT_RESULT {
    SAFE = 0,
    UNSAFE_WX = 1,
    UNSAFE_QQ = 1 << 1,
    UNSAFE_ICP  = 1 << 2,
    UNSAFE_WALLED = 1 << 3,
  }
  
export interface DomainDetectResult {
  id: number;
  domain: string;
  backup_domain:string;
  safe_count:number;
  unsafe_count:number;
  result:number;
  error:string;
  created_at: string;
  updated_at: string;
}
