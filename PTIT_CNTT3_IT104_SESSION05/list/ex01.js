"use strict";
class Vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`Tên: ${this.name}, Năm sản xuất: ${this.year}, Hãng xe: ${this.company}`);
    }
}
const vehicle1 = new Vehicle("Toyota Camry", 2020, "Toyota");
const vehicle2 = new Vehicle("Honda Civic", 2022, "Honda");
vehicle1.printInfo();
vehicle2.printInfo();
