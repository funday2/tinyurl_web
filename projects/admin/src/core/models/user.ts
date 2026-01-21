import { FilterBase, SORT_ORDER_TYPE } from "./filter";
import { UrlPackage } from "./package";

export interface User {
  uid: number;
  username: string;
  email:string;
  mobile:string;
  created_at: string;
  register_ip:string;
  status: number;
  package_id:number;
  purchased:string;
  expired:string;
  duration:number;
  package: UrlPackage|null;
}

export interface Stats {
  total: any;
  today: any;
  daily: any;
  today_regist_users:number;
  total_regist_users:number;
}



export enum SEARCH_USER_KEYWORD_TYPE {
    UNKOWN = 0,
    USERNAME = 1,
    USERID   = 2,
    EMAIL = 3,
    PHONE = 4
}
  export class UserFilter extends FilterBase {
      keyword:string;
	    keyword_type:SEARCH_USER_KEYWORD_TYPE;
      ignore_experience:boolean
      constructor({
        limit,
        offset,
        ignore_experience = false,
        sort_order = SORT_ORDER_TYPE.UNKOWN,
        sort_field = "",
        keyword = "",
        keyword_type = SEARCH_USER_KEYWORD_TYPE.UNKOWN,
      }: {
        limit?: number;
        offset?: number;
        sort_order?: SORT_ORDER_TYPE;
        sort_field?: string;
        keyword?: string;
        keyword_type?:SEARCH_USER_KEYWORD_TYPE;
        ignore_experience?:boolean;
      }) {
        super(limit, offset, sort_order, sort_field);
        this.keyword = keyword;
        this.keyword_type = keyword_type;
        this.ignore_experience = ignore_experience;
      }

      override reset(){
        super.reset()
        this.keyword = ""
        this.keyword_type = SEARCH_USER_KEYWORD_TYPE.UNKOWN
        this.ignore_experience = false
      }
    }