import type { ProductCategory } from "./product";

export type StallStatus = "activo" | "pausado" | "revision" | string;

export interface Market {
  id: string;
  slug: string;
  name: string;
  zone: string;
  address: string;
  stallCount: number;
  categories: Array<ProductCategory>;
  hours: string;
  description?: string;
  createdAt: Date;
}

export interface MarketSupabase {
  id: any;
  slug: any;
  name: any;
  zone: any;
  address: any;
  stall_count: any;
  hours: any;
  description: any;
  created_at: any;
}

export interface Stall {
  id: string;
  slug: string;
  marketId: string;
  name: string;
  category: ProductCategory;
  owner: string;
  description?: string;
  hours: string;
  openNow: boolean;
}