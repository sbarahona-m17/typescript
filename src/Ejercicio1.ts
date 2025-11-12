interface Vehicle {
  model: string;
  year: number;
  color: string;
}

interface Car extends Vehicle {
  doors: number;         
  transmission: string;  
}

interface Motorcycle extends Vehicle {
  engineCapacity: number; 
  hasSidecar: boolean;    
}

class VehicleInfo implements Car, Motorcycle {
  model: string;
  year: number;
  color: string;
  doors: number;
  transmission: string;
  engineCapacity: number;
  hasSidecar: boolean;

  constructor(
    model: string,
    year: number,
    color: string,
    doors: number,
    transmission: string,
    engineCapacity: number,
    hasSidecar: boolean
  ) {
    this.model = model;
    this.year = year;
    this.color = color;
    this.doors = doors;
    this.transmission = transmission;
    this.engineCapacity = engineCapacity;
    this.hasSidecar = hasSidecar;
  }

  printInfo(): void {
    console.log(`Modelo: ${this.model}`);
    console.log(`Año: ${this.year}`);
    console.log(`Color: ${this.color}`);
    console.log(`Puertas: ${this.doors}`);
    console.log(`Transmisión: ${this.transmission}`);
    console.log(`Cilindraje: ${this.engineCapacity}cc`);
    console.log(`¿Tiene sidecar?: ${this.hasSidecar ? "Sí" : "No"}`);
  }
}

const myVehicle = new VehicleInfo(
  "Yamaha R15",
  2023,
  "Azul",
  0,
  "Manual",
  155,
  false
);

myVehicle.printInfo();