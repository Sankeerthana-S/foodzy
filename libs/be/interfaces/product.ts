interface baseProduct {
  name: string;
  mrp_price: number;
  sale_price: number;
  description: string;
}

export namespace Product {
  export interface Schema extends baseProduct {
    id: string;
    is_avail: boolean;
    created_at: Date;
    modified_at: Date;
    deleted_at: Date | null;
  }

  export interface AddRequest extends baseProduct {}
}
