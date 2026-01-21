export enum ENTITY_STATUS {
    UNKOWN = 0,
    ENABLE = 1, // 可用
    DISABLE = 1 << 1, // 禁用
    DISCARD = 1 << 2 // 弃用
}

export enum SORT_ORDER_TYPE {
    UNKOWN = 0,
    ASC = 1,
    DESC = 2
}


// Define FilterBase class in TypeScript
export class FilterBase {
    limit: number;
    offset: number;
    sort_order: SORT_ORDER_TYPE;
    sort_field: string;
  
    constructor(
        limit: number = 0, 
        offset: number = 0, 
        sortOrder: SORT_ORDER_TYPE = SORT_ORDER_TYPE.UNKOWN,
         sortField: string = "") {
      this.limit = limit;
      this.offset = offset;
      this.sort_order = sortOrder;
      this.sort_field = sortField;
    }
    resetSortOrder(){
      if(this.sort_order == SORT_ORDER_TYPE.ASC){
        this.sort_order = SORT_ORDER_TYPE.DESC
      }else{
        this.sort_order = SORT_ORDER_TYPE.ASC
      }
    }
    reset(){
      this.offset = 0;
      this.sort_order = SORT_ORDER_TYPE.DESC;
      this.sort_field = "";
    }
  }