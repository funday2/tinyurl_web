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

export interface Usage {
  urlsTotal: number;
  urlsDaily: number;
}

export interface UrlPackage {
  pid: number;
  pname: string;
  quota: Quota;
  permission: Permission;
  prices: any | any[];
  purchased: boolean;
  expired: string;
  expiration: number;
}