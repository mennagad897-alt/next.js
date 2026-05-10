// types/product.ts
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[]; // لاحظي هنا إنها مصفوفة روابط
  category: {
    id: number;
    name: string;
    image: string;
  };
}