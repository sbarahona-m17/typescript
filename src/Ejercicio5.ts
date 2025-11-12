interface Database {
  connect(): void;
  find(table: string, query: string): void;
  update(table: string, data: object): void;
  disconnect(): void;
}

class MySQLDatabase implements Database {
  connect(): void {
    console.log("Conectando a la base de datos MySQL...");
  }

  find(table: string, query: string): void {
    console.log(`Buscando en tabla '${table}' (MySQL): ${query}`);
  }

  update(table: string, data: object): void {
    console.log(`Actualizando tabla '${table}' (MySQL) con:`, data);
  }

  disconnect(): void {
    console.log("Desconectando de la base de datos MySQL...");
  }
}

class SQLiteDatabase implements Database {
  connect(): void {
    console.log("Abriendo conexión SQLite local...");
  }

  find(table: string, query: string): void {
    console.log(`Consultando tabla '${table}' (SQLite): ${query}`);
  }

  update(table: string, data: object): void {
    console.log(`Modificando tabla '${table}' (SQLite) con:`, data);
  }

  disconnect(): void {
    console.log("Cerrando conexión SQLite...");
  }
}

function operateDatabase(db: Database) {
  db.connect();
  db.find("users", "SELECT * FROM users WHERE id = 1");
  db.update("users", { name: "Sofía", email: "sofia@example.com" });
  db.disconnect();
}

console.log("=== Usando MySQLDatabase ===");
const mysql = new MySQLDatabase();
operateDatabase(mysql);

console.log("\n=== Usando SQLiteDatabase ===");
const sqlite = new SQLiteDatabase();
operateDatabase(sqlite);