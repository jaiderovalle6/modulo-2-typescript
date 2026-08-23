import type { Product } from "./models/product.js";
import type { Customer } from "./models/customer.js";
import { PaymentMethod, type Order } from "./models/order.js";
import type { ServiceResponse } from "./types/response.js";
import { 
  findProductById, 
  updateStock, 
  getAvailableProducts, 
  searchProducts, 
  getCatalogResponse 
} from "./services/product.service.js";
import { 
  calculateOrderTotal, 
  updateOrderStatus, 
  createOrderItem 
} from "./services/order.service.js";

const products: Product[] = [
  { id: 1, name: "Laptop", description: "Equipo portátil 16GB", price: 2800000, stock: 5, available: true },
  { id: 2, name: "Monitor", description: "Monitor 24 pulgadas", price: 850000, stock: 8, available: true },
  { id: 3, name: "Mouse", description: "Mouse inalámbrico", price: 80000, stock: 0, available: false }
];

const customer: Customer = {
  id: 1,
  name: "Carlos Martínez",
  email: "carlos@example.com"
};

const catalogRes = getCatalogResponse(products);
console.log("--- RETO 5: Respuesta de Catálogo ---");
console.dir(catalogRes, { depth: null });

console.log("\n--- RETO 1: Productos Disponibles ---");
console.table(getAvailableProducts(products));

console.log("\n--- RETO 2: Búsqueda por término ('LAP') ---");
console.table(searchProducts(products, "lap"));

const laptop = findProductById(products, 1);
const monitor = findProductById(products, 2);

if (!laptop || !monitor) {
  throw new Error("Productos no encontrados");
}

const items = [
  createOrderItem(laptop, 1),
  createOrderItem(monitor, 2)
];

let order: Order = {
  id: 1,
  customer,
  items,
  status: "pending",
  paymentMethod: PaymentMethod.CARD,
  total: calculateOrderTotal(items)
};

const response: ServiceResponse<Order> = {
  success: true,
  message: "Pedido creado correctamente",
  data: order
};

console.log("\n--- FLUJO DE PEDIDO ---");
console.dir(response, { depth: null });

order = updateOrderStatus(order, "paid");
console.log("\n--- RETO 3: Estado de pedido actualizado ---");
console.log("Nuevo estado:", order.status);

type Identifier = number | string;

function describeIdentifier(id: Identifier): void {
  if (typeof id === "number") {
    console.log(`ID numérico detectado: ${id.toFixed(0)}`);
  } else {
    console.log(`ID textual detectado: ${id.toUpperCase()}`);
  }
}

console.log("\n--- RETO 6: Narrowing con Identifier ---");
describeIdentifier(1024);
describeIdentifier("prod-abc-99");