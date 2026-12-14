"use strict";
/**
 * HYBRID INHERITANCE
 * A combination of more than one inheritance type
 * (hierarchical + multilevel + interface-based multiple inheritance).
 *
 * Diagram 1: University Management System
 * Diagram 2: E-Commerce Application
 */
Object.defineProperty(exports, "__esModule", { value: true });
// ===================== Diagram 1: University Management System =====================
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayDetails() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
// Hierarchical: Student and Teacher both extend Person
class Student extends Person {
    constructor(name, age, rollNo) {
        super(name, age);
        this.rollNo = rollNo;
    }
    attendClass() {
        console.log(`${this.name} (Roll No: ${this.rollNo}) is attending class.`);
    }
}
class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    teach() {
        console.log(`${this.name} is teaching ${this.subject}.`);
    }
}
// Multilevel + interface: ResearchStudent extends Student implements Researcher
class ResearchStudent extends Student {
    constructor(name, age, rollNo, researchTopic) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }
    conductResearch() {
        console.log(`${this.name} is conducting research on "${this.researchTopic}".`);
    }
    submitThesis() {
        console.log(`${this.name} submitted a thesis on "${this.researchTopic}".`);
    }
}
// ===================== Diagram 2: E-Commerce Application =====================
class User {
    constructor(userId, name) {
        this.userId = userId;
        this.name = name;
    }
    login() {
        console.log(`${this.name} (ID: ${this.userId}) logged in.`);
    }
    logout() {
        console.log(`${this.name} (ID: ${this.userId}) logged out.`);
    }
}
// Hierarchical: Customer and Seller both extend User
class Customer extends User {
    constructor(userId, name) {
        super(userId, name);
    }
    placeOrder() {
        console.log(`${this.name} placed an order.`);
    }
    viewOrders() {
        console.log(`${this.name} is viewing their orders.`);
    }
}
class Seller extends User {
    constructor(userId, name) {
        super(userId, name);
    }
    addProduct() {
        console.log(`${this.name} added a new product.`);
    }
    manageProducts() {
        console.log(`${this.name} is managing products.`);
    }
}
// Multilevel: PremiumCustomer extends Customer
class PremiumCustomer extends Customer {
    constructor(userId, name, discount) {
        super(userId, name);
        this.discount = discount;
    }
    applyDiscount() {
        console.log(`${this.name} gets a ${this.discount}% premium discount.`);
    }
}
// Multilevel + interface: PremiumBuyer extends PremiumCustomer implements Payable
class PremiumBuyer extends PremiumCustomer {
    constructor(userId, name, discount, membership) {
        super(userId, name, discount);
        this.membership = membership;
    }
    buyProduct() {
        console.log(`${this.name} (${this.membership} member) bought a product.`);
    }
    makePayment() {
        console.log(`${this.name} paid for the order with the ${this.discount}% discount applied.`);
    }
}
// ---------- Demo ----------
console.log("===== Hybrid Inheritance =====");
console.log("\n--- Diagram 1: University Management System ---");
const teacher = new Teacher("Dr. Rao", 45, "Machine Learning");
teacher.displayDetails();
teacher.teach();
const rs = new ResearchStudent("Abhijith", 22, 301, "Computer Vision for Agriculture");
rs.displayDetails(); // from Person
rs.attendClass(); // from Student
rs.conductResearch(); // from Researcher interface
rs.submitThesis(); // own method
console.log("\n--- Diagram 2: E-Commerce Application ---");
const seller = new Seller(1, "Ravi Stores");
seller.login();
seller.addProduct();
seller.manageProducts();
seller.logout();
const buyer = new PremiumBuyer(2, "Sneha", 15, "Gold");
buyer.login(); // from User
buyer.placeOrder(); // from Customer
buyer.viewOrders(); // from Customer
buyer.applyDiscount(); // from PremiumCustomer
buyer.buyProduct(); // own method
buyer.makePayment(); // from Payable interface
buyer.logout();
