export interface Category {
  name: string;
  id: number;
  canDelete: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  rate: number;
  price: number;
  canDelete: boolean;
}

export interface categoryResponse {
  data: Category[];
}

export interface ProductResponse {
  data: {
    currentPage: number;
    hasMore: boolean;
    items: Product[];
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
}
