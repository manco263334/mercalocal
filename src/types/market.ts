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

export interface MarketSupabase extends BaseEntity {
  slug: any;
  name: any;
  zone: any;
  address: any;
  stallCount: any;
  hours: any;
  description: any;
  createdAt: any;
  updatedAt?: any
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