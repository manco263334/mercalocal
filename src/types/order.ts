import { BaseEntity } from "./base";

export type OrderStatus = "pendiente" | "confirmado" | "preparacion" | "listo" | string;

export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface Order extends BaseEntity {
  number: string;
  stallSlug: string;
  dateLabel: string;
  pickupSlot: string;
  status: OrderStatus;
  items: Array<OrderItem>;
  total: number;
}

export interface CartLine {
  productId: string;
  quantity: number;
  amount: number;
}

export interface PanelOrder {
  number: string;
  customer: string;
  itemsCount: number;
  total: number;
  pickupSlot: string;
  status: OrderStatus;
}
