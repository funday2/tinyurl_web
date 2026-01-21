export interface Permission {
  bulkCreate: boolean;
  apiAccess: boolean;
  editLink: boolean;
  advanceLink:boolean;
  qrcodeLink:boolean;
  customLink: boolean;
  miniProgram: boolean;
  privateDomain: boolean;
}

export interface Quota {
  urlsTotal: number;
  urlsTrackable: number;
  urlsDaily: number;
  jumpsDaily: number;
}

export interface Price {
  duration: number;
  current: number;
}

export interface UrlPackage {
  pid: number;
  pname: string;
  permission: Permission;
  level:number;
  quota: Quota;
  prices: Price[];
  purchased: boolean;
  expired: string;
  expiration: number;
}