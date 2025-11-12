interface Product {
  name: string;   
  price: number;  
  quantity: number; 
}

interface Inventory {
  products: Product[]; 

  addProduct(product: Product): void; 
  findProduct(name: string): Product | undefined; 
}

class StoreInventory implements Inventory {
  products: Product[] = [];

  addProduct(product: Product): void {
    this.products.push(product);
    console.log(`Producto "${product.name}" agregado al inventario.`);
  }

  findProduct(name: string): Product | undefined {
    return this.products.find((p) => p.name.toLowerCase() === name.toLowerCase());
  }

  showAllProducts(): void {
    console.log("\n Inventario actual:");
    this.products.forEach((p) => {
      console.log(`- ${p.name} | Precio: $${p.price} | Cantidad: ${p.quantity}`);
    });
  }
}

const store = new StoreInventory();

store.addProduct({ name: "Laptop", price: 3500000, quantity: 5 });
store.addProduct({ name: "Mouse", price: 50000, quantity: 20 });
store.addProduct({ name: "Teclado", price: 120000, quantity: 10 });

store.showAllProducts();

const search = store.findProduct("Mouse");
if (search) {
  console.log(`\nProducto encontrado: ${search.name}, Precio: $${search.price}, Cantidad: ${search.quantity}`);
} else {
  console.log("\nProducto no encontrado.");
}