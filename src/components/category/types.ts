export interface CategoryProductItem {
  sku: string;
  slug: string;
  name: string;
  tradeName?: string;
  description: string;
  href: string;
  image?: string;
  hsCode: string;
  origin: string;
  grades?: string;
  packaging?: string;
  productForm: string;
  forms: string[];
  varieties: string;
}

export interface MultiInquiryItem {
  sku: string;
  name: string;
  hsCode: string;
  quantity: string;
  unit: string;
  grade: string;
  packaging: string;
}
