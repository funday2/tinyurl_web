export enum TINY_URL_TYPE {
  UNKOWN = 0,
  NORMAL = 1,
  WEIXIN = 1 << 1,
  ADVANCE_LINK = 1 << 2,
  QRCODE = 1 << 13,
  CUSTOM_PATH = 1 << 14
}


export enum TINY_URL_SUB_TYPE {
  UNKOWN = 0,
  DEVICE_LINK = 1,
  WEIGHT_LINK = 1 << 1,
  TIME_LINK = 1 << 2,
  REGION_LINK = 1 << 3,
  BURN_READED_LINK = 1 << 4,
  PASSWORD_LINK = 1 << 5
}

export interface Url {
  rid: number;
  domain: number;
  path: string;
  url: string;
  type: TINY_URL_TYPE;
  origin: any;
  description: string;
  rgroup: number;
  groupName: string;
  analysis:boolean;
  status: number;
  owner: number;
  ownerName: string;
  created: string;
  stats: any;
  wechat_prompt_browser_enable:boolean;
  qq_prompt_browser_enable:boolean
}

export interface UrlGroup {
  gid: number;
  gname: string;
}

export interface UrlMetric {
  created_at: string;
  ip: string;
  city:string;
  device:number;
  new_comer: boolean;
}

export interface UrlStats {
  daily: any;
  hourly: any;
}

export interface WeightLinkItem {
  weight: number;
  url: string;
}

export interface WeightLink {
  links: WeightLinkItem[];
}

export interface TimeLinkItem {
  begin: number;
  end: number;
  url: string;
}

export interface TimeLink {
  links: TimeLinkItem[];
  url: string;
}

export interface RegionLinkItem {
  region: string;
  url: string;
}

export interface RegionLink {
  links: RegionLinkItem[];
  url: string;
}

export interface DevceLink{
  url:string;
  pc: string;
  android: string; 
  iphone: string;
  mac: string;
  ipad: string; 
}

export interface BurnReadLink {
  url: string;
  limit: number;
  end_at: Date | null;
}

export interface PasswordLink {
  url: string;
  tips: string;
  password: string;
}

export interface UrlOrigin{
  sub_type:number;
  smart_links:any;
}

export interface UrlTemplate {
  tid: number;
  name: string;
  owner: number;
  ownerName: string;
  content: string;
  ttype:number;
}

export interface UrlOrder {
  oid: number;
  created: string;
  price: number;
  duration: number;
  package: any;
  method: number;
  status:number;
  externalOrderNo: string;
  updated: string;
  owner: number;
  ownerName: string;
}