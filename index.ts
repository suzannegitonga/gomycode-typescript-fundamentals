// 1. Define the Vehicle interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
    // The interface defines the contract: returns void. 
    // (Note: Interfaces cannot contain actual implementation/logging in TS)
    start(): void; 
}

// 2. Implement the Car class
class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    // Constructor to initialize properties
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // Implement the start method
    start(): void {
        console.log("Car engine started");
    }
}

// 3. Create an instance of the Car class
const myCar = new Car("Toyota", "Corolla", 2023);

// 4. Call the start method to verify it works
myCar.start();

// Optional: Log the car details to the console to verify the constructor worked
console.log(`Vehicle Details: ${myCar.year} ${myCar.make} ${myCar.model}`);