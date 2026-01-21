import { User } from "./user";

export interface Response {
  errno: string;
  message: string;
}

export interface UserResponse extends Response {
  user: User;
}