/**
 * HYBRID INHERITANCE
 * A combination of more than one inheritance type
 * (hierarchical + multilevel + interface-based multiple inheritance).
 *
 * Diagram 1: University Management System
 * Diagram 2: E-Commerce Application
 */

// ===================== Diagram 1: University Management System =====================
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  displayDetails(): void {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

// Hierarchical: Student and Teacher both extend Person
class Student extends Person {
  rollNo: number;

  constructor(name: string, age: number, rollNo: number) {
    super(name, age);
    this.rollNo = rollNo;
  }

  attendClass(): void {
    console.log(`${this.name} (Roll No: ${this.rollNo}) is attending class.`);
  }
}

class Teacher extends Person {
  subject: string;

  constructor(name: string, age: number, subject: string) {
    super(name, age);
    this.subject = subject;
  }

  teach(): void {
    console.log(`${this.name} is teaching ${this.subject}.`);
  }
}

interface Researcher {
  conductResearch(): void;
}

// Multilevel + interface: ResearchStudent extends Student implements Researcher
class ResearchStudent extends Student implements Researcher {
  researchTopic: string;

  constructor(name: string, age: number, rollNo: number, researchTopic: string) {
    super(name, age, rollNo);
    this.researchTopic = researchTopic;
  }

  conductResearch(): void {
    console.log(`${this.name} is conducting research on "${this.researchTopic}".`);
  }

  submitThesis(): void {
    console.log(`${this.name} submitted a thesis on "${this.researchTopic}".`);
  }
}

// ===================== Diagram 2: E-Commerce Application =====================
class User {
  userId: number;
  name: string;

  constructor(userId: number, name: string) {
    this.userId = userId;
    this.name = name;
  }

  login(): void {
    console.log(`${this.name} (ID: ${this.userId}) logged in.`);
  }

  logout(): void {
    console.log(`${this.name} (ID: ${this.userId}) logged out.`);
  }
}

// Hierarchical: Customer and Seller both extend User
class Customer extends User {
  constructor(userId: number, name: string) {
    super(userId, name);
  }

  placeOrder(): void {
    console.log(`${this.name} placed an order.`);
  }

  viewOrders(): void {
    console.log(`${this.name} is viewing their orders.`);
  }
}

class Seller extends User {
  constructor(userId: number, name: string) {
    super(userId, name);
  }

  addProduct(): void {
    console.log(`${this.name} added a new product.`);
  }

  manageProducts(): void {
    console.log(`${this.name} is managing products.`);
  }
}

// Multilevel: PremiumCustomer extends Customer
class PremiumCustomer extends Customer {
  discount: number;

  constructor(userId: number, name: string, discount: number) {
    super(userId, name);
    this.discount = discount;
  }

  applyDiscount(): void {
    console.log(`${this.name} gets a ${this.discount}% premium discount.`);
  }
}

interface Payable {
  makePayment(): void;
}

// Multilevel + interface: PremiumBuyer extends PremiumCustomer implements Payable
class PremiumBuyer extends PremiumCustomer implements Payable {
  membership: string;

  constructor(userId: number, name: string, discount: number, membership: string) {
    super(userId, name, discount);
    this.membership = membership;
  }

  buyProduct(): void {
    console.log(`${this.name} (${this.membership} member) bought a product.`);
  }

  makePayment(): void {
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
rs.displayDetails();   // from Person
rs.attendClass();      // from Student
rs.conductResearch();  // from Researcher interface
rs.submitThesis();     // own method

console.log("\n--- Diagram 2: E-Commerce Application ---");
const seller = new Seller(1, "Ravi Stores");
seller.login();
seller.addProduct();
seller.manageProducts();
seller.logout();

const buyer = new PremiumBuyer(2, "Sneha", 15, "Gold");
buyer.login();            // from User
buyer.placeOrder();       // from Customer
buyer.viewOrders();       // from Customer
buyer.applyDiscount();    // from PremiumCustomer
buyer.buyProduct();       // own method
buyer.makePayment();      // from Payable interface
buyer.logout();

export {};
