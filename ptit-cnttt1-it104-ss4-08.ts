
interface Product {
  readonly id: string;
  name: string;
  price: number;
}

interface OrderItem {
  product: Product;
  quantity: number;
}

interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  note?: string; 
}


function calculateOrderTotal(order: Order): number {
  return order.items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);
}


function printOrder(order: Order): void {
  console.log(` Đơn hàng: ${order.orderId}`);
  console.log(` Khách hàng: ${order.customerName}`);
  
  if (order.note) {
    console.log(` Ghi chú: ${order.note}`);
  }

  console.log(` Danh sách sản phẩm:`);

  order.items.forEach((item, index) => {
    const { name, price } = item.product;
    const { quantity } = item;
    const subtotal = price * quantity;
    console.log(
      `  ${index + 1}. ${name} - ${quantity} x ${price} = ${subtotal}đ`
    );
  });

  const total = calculateOrderTotal(order);
  console.log(` Tổng cộng: ${total}đ`);
}


const product1: Product = {
  id: "P01",
  name: "Cà phê",
  price: 20000
};

const product2: Product = {
  id: "P02",
  name: "Bánh mì",
  price: 15000
};

const myOrder: Order = {
  orderId: "ORD001",
  customerName: "Nguyễn Văn A",
  items: [
    { product: product1, quantity: 2 },
    { product: product2, quantity: 3 }
  ],
  note: "Giao hàng vào buổi sáng"
};


printOrder(myOrder);
