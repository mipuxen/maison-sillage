// Mahsulot turlari / Product types

export type Category = "RUNNING" | "LIFESTYLE" | "COURT" | "TRAINING" | "FORMAL";

export interface Product {
  id: string; // slug, rasm papkasi nomi ham shu / also the photo folder name
  brand: string;
  name: string;
  price: number; // USD
  images: number; // public/shoes/<id>/1.webp ... n.webp
  color: string;
  desc: string;
  materials: string[];
  category: Category;
  views: number; // ko'rishlar soni (soxta) / view count (mock)
  addedAt: string; // qo'shilgan sana / date added, "New" tartibi uchun / for "New" sort
}

export type SortKey = "new" | "price" | "views";
