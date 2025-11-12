interface User {
  id: number;
  name: string;
  email: string;
}

interface Admin extends User {
  role: string;
  permissions: string[];
}

function printUserInfo(user: User): void {
  console.log(`ID: ${user.id}`);
  console.log(`Nombre: ${user.name}`);
  console.log(`Email: ${user.email}`);

  if ("role" in user) {
    const admin = user as Admin;
    console.log(`Rol: ${admin.role}`);
    console.log(`Permisos: ${admin.permissions.join(", ")}`);
  }
}

const normalUser: User = {
  id: 1090279658,
  name: "Sofía",
  email: "sofia@gmail.com",
};

const adminUser: Admin = {
  id: 1029220491,
  name: "Juan David",
  email: "juandavid@gamil.com",
  role: "Administrador",
  permissions: ["crear", "editar", "eliminar"],
};

printUserInfo(normalUser);
printUserInfo(adminUser);