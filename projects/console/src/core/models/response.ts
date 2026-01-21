import { Domain } from "./domain";
import { UrlOrder } from "./order";
import { UrlPackage, Permission } from "./package";
import { Url, UrlGroup, UrlMetric, UrlStats } from "./url";
import { Credential, UrlPurchase, User, UserStats } from "./user";

export interface Response {
  errno: string;
  message: string;
}

export interface UserResponse extends Response {
  user: User;
}

export interface CredentialResponse extends Response {
  credential: Credential;
}

export interface DomainsResponse extends Response{
  domains: Domain[];
}

export interface UrlsResponse extends Response {
  urls: Url[];
  total: number;
}

export interface UrlGroupsResponse extends Response {
  groups: UrlGroup[];
}

export interface PackagesResponse extends Response {
  packages: UrlPackage[];
}

export interface UrlPermissionResponse extends Response {
  permission: Permission;
}

export interface UrlPurchaseResponse extends Response {
  purchase: UrlPurchase;
}

export interface UrlOrdersResponse extends Response {
  orders: UrlOrder[];
  total: number;
}

export interface UrlOrderResponse extends Response {
  oid: number;
}

export interface UrlMetricsResponse extends Response {
  metrics: UrlMetric[];
  total: number;
}

export interface UrlStatsResponse extends Response {
  stats: UrlStats;
}

export interface UserStatsResponse extends Response {
  stats: UserStats;
}