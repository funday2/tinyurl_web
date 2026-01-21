import { Quota, Usage } from "./package";

export interface User {
  uid: number;
  username: string;
  created_at: string;
}

export interface Credential {
  apikey: string;
  apisecret: string;
}

export interface UrlPurchase {
  pname: string;
  quota: Quota;
  usage: Usage;
  expired:any;
  expiration:number;
}

export interface UserData {
  originPassword: string;
  newPassword: string;
}

export interface UserStats {
  top10: any;
}