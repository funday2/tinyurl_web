
export enum TINY_URL_CLEAR_TYPE {
    UNKOWN = 0,
    UNVIEW = 1,
    VIEWED = 1 << 1,
    ALL = 1 << 2,
  }

  
export interface UrlClearTask {
    tid: number;
    uid: number;
    begin_at: number;
    frequency:number;
    retention_time:number;
    status:number;
    clear_type:TINY_URL_CLEAR_TYPE;
    server_group:string;
    created_at: string;
    updated_at: string;
  }