
class Vehicle {
    constructor(brand = "audi", color = "White", price = 4500000) {
        this.brand = brand;
        this.color = color;
        this.price = price;
    }

    display() {
        console.log("Brand: " + this.brand);
        console.log("Color: " + this.color);
        console.log("Price: " + this.price);
        console.log();
    }
}

let v1 = new Vehicle();
let v2 = new Vehicle("BMW", "Black", 5000000);
let v3 = new Vehicle("Toyota", "Red", 500000);
let v4 = new Vehicle("Honda", "Blue", 800000);

v1.display();
v2.display();
v3.display();
v4.display();
