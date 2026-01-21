export const TINY_URL_DOMAIN_TYPE_UNKOWN = 0;
export const TINY_URL_DOMAIN_TYPE_SYSTEM = 1; // 系统域名
export const TINY_URL_DOMAIN_TYPE_CUSTOM = 1 << 1; // 客户自有的域名


export interface Domain {
  did: number;
  domain: string;
  owner: number;
  dtype: number;
  is_need_check:boolean;
  redirection: string;
  status:number;
}


export interface BackupDomain {
  did: number;
  domain: string;
  owner: number;
  dtype: number;
  is_need_check:boolean;
  redirection: string;
  status:number;
  using_count:number;
}