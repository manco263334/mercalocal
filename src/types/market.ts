import type { BaseEntity } from "./base";
import type { ProductCategory } from "./product";

export type StallStatus = "activo" | "pausado" | "revision" | string;

export interface Market extends BaseEntity {
  slug: string;
  name: string;
  zone: string;
  address: string;
  stallCount: number;
  categories: Array<ProductCategory>;
  hours: string;
  description?: string;
}

export interface MarketSupabase extends Omit<BaseEntity, "createdAt" | "updatedAt"> {
  slug: any;
  name: any;
  zone: any;
  address: any;
  stall_count: any;
  hours: any;
  description: any;
  created_at: any;
  updated_at?: any;
}

export interface Stall extends BaseEntity {
  slug: string;
  marketId: string;
  name: string;
  category: ProductCategory;
  owner: string;
  description?: string;
  hours: string;
  openNow: boolean;
}