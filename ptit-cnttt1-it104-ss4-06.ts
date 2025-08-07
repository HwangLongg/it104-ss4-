type Product = {
  id: string;
  name: string;
  price: number;
  category: {
    id: string;
    name: string;
  };
  discount?: number; // optional
};

const listProduct: Product[] = [
  {
    id: "p1",
    name: "Laptop",
    price: 2000,
    category: { id: "c1", name: "Electronics" },
    discount: 10
  },
  {
    id: "p2",
    name: "Bàn phím",
    price: 500,
    category: { id: "c2", name: "Phụ kiện" }
  },
  {
    id: "p3",
    name: "Chuột",
    price: 300,
    category: { id: "c2", name: "Phụ kiện" },
    discount: 5
  }
];

function getFinalPrice(product: Product): number {
  if (product.discount) {
    return product.price * (1 - product.discount / 100);
  }
  return product.price;
}

function printProductInfo(product: Product): void {
  console.log(`Sản phẩm: ${product.name}`);
  console.log(`Danh mục: ${product.category.name}`);
  console.log(`Giá gốc: ${product.price}`);
  console.log(`Giảm giá: ${product.discount ?? 0}%`);
  console.log(`Giá sau giảm: ${getFinalPrice(product)}\n`);
}


listProduct.forEach(printProductInfo);
