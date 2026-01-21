export interface User {
  uid: number;
  nickname: string | null;
}

export interface Credential {
  username: string;
  password: string;
  mobile:string;
  nonce:number;
}