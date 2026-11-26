import { BaseEntity } from "./base";

export type ProductCategory =
  | "Frutas" | "Verduras" | "Carnes" | "Pescados" | "Tortillas" | "Lácteos" | string;

export type SaleUnit = "kg" | "pieza" | "manojo" | "litro" | "docena" | "paquete" | string;

export type Availability = "disponible" | "pocas" | "agotado" | string;

export interface Product extends BaseEntity {
  stallSlug: string;
  name: string;
  category: ProductCategory;
  section: string;
  price: number;
  unit: SaleUnit;
  availability: Availability;
  description?: string;
}