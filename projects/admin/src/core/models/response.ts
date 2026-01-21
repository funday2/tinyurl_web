import { Domain } from "./domain";
import { UrlPackage } from "./package";
import { Url, UrlOrder, UrlTemplate } from "./url";
import { Stats, User } from "./user";

export interface Response {
  errno: string;
  message: string;
}

export interface UserResponse extends Response {
  user: User;
}

export interface UsersResponse extends Response {
  users: User[];
  total: number;
}

export interface UrlsResponse extends Response {
  urls: Url[];
  total: number;
}

export interface UrlTemplatesResponse extends Response {
  templates: UrlTemplate[];
  total: number;
}

export interface DomainsResponse extends Response {
  domains: Domain[];
  total: number;
}

export interface PackagesResponse extends Response {
  packages: UrlPackage[];
}

export interface StatsResponse extends Response {
  stats: Stats;
}

export interface UrlOrdersResponse extends Response {
  orders: UrlOrder[];
  total: number;
}