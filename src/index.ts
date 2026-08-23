type ProductId = number;

interface Product {
  id: ProductId;
  name: string;
  description?: string;
  price: number;
  stock: number;
  available: boolean;
}

type OrderStatus = 
  | "pending"
  | "paid"
  | "shipped"
  | "cancelled";

enum PaymentMethod {
  CASH = "CASH",
  CARD = "CARD",
  TRANSFER = "TRANSFER"
}

interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
}

interface OrderItem {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
}

interface Order {
  id: number;
  customer: Customer;
  items: OrderItem[];
  status: OrderStatus;
  paymentMethod: PaymentMethod; 
  total: number;
}

const products: Product[] = [
  { id: 1, name: "Laptop", description: "Equipo portátil de 16 GB de RAM", price: 2800000, stock: 5, available: true },
  { id: 2, name: "Monitor", price: 850000, stock: 8, available: true },
  { id: 3, name: "Mouse", price: 80000, stock: 20, available: true }
];

function calculateOrderTotal(items: OrderItem[]): number {
  return items.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  );
}

function findProductById(products: Product[], id: number): Product | undefined {
  return products.find((product) => product.id === id);
}

function updateStock(product: Product, quantity: number): Product {
  if (quantity <= 0) {
    throw new Error("Quantity must be greater than zero");
  }
  if (quantity > product.stock) {
    throw new Error("Insufficient stock");
  }
  const newStock = product.stock - quantity;
  return {
    ...product,
    stock: newStock,
    available: newStock > 0
  };
}

const customer: Customer = {
  id: 1,
  name: "Carlos Martínez",
  email: "carlos@example.com"
};

const laptop = findProductById(products, 1);
const mouse = findProductById(products, 3);

if (!laptop || !mouse) {
  throw new Error("No fue posible construir el pedido");
}

const items: OrderItem[] = [
  { productId: laptop.id, productName: laptop.name, unitPrice: laptop.price, quantity: 1 },
  { productId: mouse.id, productName: mouse.name, unitPrice: mouse.price, quantity: 2 }
];

const order: Order = {
  id: 1,
  customer,
  items,
  status: "pending",
  paymentMethod: PaymentMethod.CARD, // Uso del enum aquí
  total: calculateOrderTotal(items)
};

console.log("Pedido creado:", order);
console.log("Stock de laptop tras vender 1:", updateStock(laptop, 1).stock);

const selectedProduct = findProductById(products, 99); 

if (selectedProduct) {
  console.log("Producto encontrado:", selectedProduct.name);
} else {
  console.log("Producto no encontrado en el catálogo");
}

interface ServiceResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const response: ServiceResponse<Order> = {
  success: true,
  message: "Pedido creado correctamente",
  data: order
};

console.dir(response, { depth: null });