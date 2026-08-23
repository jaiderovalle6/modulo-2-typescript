import type { OrderItem, Order, OrderStatus } from "../models/order.js";
import type { Product } from "../models/product.js";

export function calculateOrderTotal(items: OrderItem[]): number {
  return items.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  );
}

export function updateOrderStatus(order: Order, status: OrderStatus): Order {
  return {
    ...order,
    status
  };
}

export function createOrderItem(product: Product, quantity: number): OrderItem {
  if (quantity <= 0) {
    throw new Error("La cantidad debe ser mayor a cero");
  }
  if (quantity > product.stock) {
    throw new Error(`Stock insuficiente para el producto ${product.name}. Stock actual: ${product.stock}`);
  }

  return {
    productId: product.id,
    productName: product.name,
    unitPrice: product.price,
    quantity
  };
}