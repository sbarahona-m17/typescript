interface BaseObject {
  id: number;
}

interface User extends BaseObject {
  name: string;
  email: string;
}

interface Product extends BaseObject {
  name: string;
  price: number;
}

interface Order extends BaseObject {
  productId: number;
  userId: number;
  quantity: number;
}

function printData<T extends BaseObject>(item: T): void {
  console.log("ID:", item.id);
  console.log("Datos:", item);
  console.log("------------------------");
}

const user: User = { id: 1, name: "Sofía", email: "sofia@gmail.com" };
const product: Product = { id: 101, name: "Laptop", price: 3500000 };
const order: Order = { id: 5001, productId: 101, userId: 1, quantity: 2 };

printData(user);
printData(product);
printData(order);