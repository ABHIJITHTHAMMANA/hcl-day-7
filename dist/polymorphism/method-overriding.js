"use strict";
/**
 * RUNTIME POLYMORPHISM (Method Overriding)
 * A parent-class reference can hold a child object, and the child's
 * overridden method is chosen at runtime.
 *
 * Example 1: Online Payment Application
 * Example 2: Food Delivery Application (Swiggy / Zomato)
 */
Object.defineProperty(exports, "__esModule", { value: true });
// ===================== 1. Online Payment Application =====================
class Payment {
    constructor(amount) {
        this.amount = amount;
    }
    pay() {
        console.log(`Paying Rs.${this.amount} using a generic payment method.`);
    }
}
class UPI extends Payment {
    constructor(amount, upiId) {
        super(amount);
        this.upiId = upiId;
    }
    pay() {
        console.log(`Paid Rs.${this.amount} using UPI (${this.upiId}).`);
    }
}
class CreditCard extends Payment {
    constructor(amount, cardNumber) {
        super(amount);
        this.cardNumber = cardNumber;
    }
    pay() {
        const lastFour = String(this.cardNumber).slice(-4);
        console.log(`Paid Rs.${this.amount} using Credit Card ending with ${lastFour}.`);
    }
}
class NetBanking extends Payment {
    constructor(amount, bankName) {
        super(amount);
        this.bankName = bankName;
    }
    pay() {
        console.log(`Paid Rs.${this.amount} using Net Banking (${this.bankName}).`);
    }
}
// Customer uses a Payment reference (association) – the actual object decides pay()
class PaymentCustomer {
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    makePayment(payment) {
        console.log(`${this.name} (ID: ${this.customerId}) is making a payment...`);
        payment.pay(); // runtime polymorphism
    }
}
// ===================== 2. Food Delivery Application =====================
class Restaurant {
    constructor(restaurantName) {
        this.restaurantName = restaurantName;
    }
    prepareFood() {
        console.log(`${this.restaurantName} is preparing food.`);
    }
}
class PizzaRestaurant extends Restaurant {
    constructor(restaurantName, pizzaType) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }
    prepareFood() {
        console.log(`${this.restaurantName}: baking a ${this.pizzaType} pizza in the oven.`);
    }
}
class BiryaniRestaurant extends Restaurant {
    constructor(restaurantName, biryaniType) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }
    prepareFood() {
        console.log(`${this.restaurantName}: cooking ${this.biryaniType} biryani on dum.`);
    }
}
class BurgerRestaurant extends Restaurant {
    constructor(restaurantName, burgerType) {
        super(restaurantName);
        this.burgerType = burgerType;
    }
    prepareFood() {
        console.log(`${this.restaurantName}: grilling a ${this.burgerType} burger.`);
    }
}
class FoodCustomer {
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    placeOrder(restaurant) {
        console.log(`${this.name} (ID: ${this.customerId}) placed an order at ${restaurant.restaurantName}.`);
        restaurant.prepareFood(); // runtime polymorphism
    }
}
// ---------- Demo ----------
console.log("===== Runtime Polymorphism (Method Overriding) =====");
console.log("\n--- 1. Online Payment Application ---");
const customer1 = new PaymentCustomer(101, "Abhijith");
// Parent-type variables holding child objects
const p1 = new UPI(500, "abhijith@upi");
const p2 = new CreditCard(2500, 4111111111111234);
const p3 = new NetBanking(10000, "SBI");
customer1.makePayment(p1);
customer1.makePayment(p2);
customer1.makePayment(p3);
console.log("\nLooping over an array of Payment references:");
const payments = [p1, p2, p3];
payments.forEach((p) => p.pay());
console.log("\n--- 2. Food Delivery Application (Swiggy / Zomato) ---");
const customer2 = new FoodCustomer(202, "Sneha");
const r1 = new PizzaRestaurant("Pizza Hub", "Margherita");
const r2 = new BiryaniRestaurant("Biryani House", "Hyderabadi Chicken");
const r3 = new BurgerRestaurant("Burger Point", "Veg Cheese");
customer2.placeOrder(r1);
customer2.placeOrder(r2);
customer2.placeOrder(r3);
