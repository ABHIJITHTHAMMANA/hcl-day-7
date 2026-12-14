/**
 * RUNTIME POLYMORPHISM (Method Overriding)
 * A parent-class reference can hold a child object, and the child's
 * overridden method is chosen at runtime.
 *
 * Example 1: Online Payment Application
 * Example 2: Food Delivery Application (Swiggy / Zomato)
 */

// ===================== 1. Online Payment Application =====================
class Payment {
  amount: number;

  constructor(amount: number) {
    this.amount = amount;
  }

  pay(): void {
    console.log(`Paying Rs.${this.amount} using a generic payment method.`);
  }
}

class UPI extends Payment {
  upiId: string;

  constructor(amount: number, upiId: string) {
    super(amount);
    this.upiId = upiId;
  }

  override pay(): void {
    console.log(`Paid Rs.${this.amount} using UPI (${this.upiId}).`);
  }
}

class CreditCard extends Payment {
  cardNumber: number;

  constructor(amount: number, cardNumber: number) {
    super(amount);
    this.cardNumber = cardNumber;
  }

  override pay(): void {
    const lastFour = String(this.cardNumber).slice(-4);
    console.log(`Paid Rs.${this.amount} using Credit Card ending with ${lastFour}.`);
  }
}

class NetBanking extends Payment {
  bankName: string;

  constructor(amount: number, bankName: string) {
    super(amount);
    this.bankName = bankName;
  }

  override pay(): void {
    console.log(`Paid Rs.${this.amount} using Net Banking (${this.bankName}).`);
  }
}

// Customer uses a Payment reference (association) – the actual object decides pay()
class PaymentCustomer {
  customerId: number;
  name: string;

  constructor(customerId: number, name: string) {
    this.customerId = customerId;
    this.name = name;
  }

  makePayment(payment: Payment): void {
    console.log(`${this.name} (ID: ${this.customerId}) is making a payment...`);
    payment.pay(); // runtime polymorphism
  }
}

// ===================== 2. Food Delivery Application =====================
class Restaurant {
  restaurantName: string;

  constructor(restaurantName: string) {
    this.restaurantName = restaurantName;
  }

  prepareFood(): void {
    console.log(`${this.restaurantName} is preparing food.`);
  }
}

class PizzaRestaurant extends Restaurant {
  pizzaType: string;

  constructor(restaurantName: string, pizzaType: string) {
    super(restaurantName);
    this.pizzaType = pizzaType;
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName}: baking a ${this.pizzaType} pizza in the oven.`);
  }
}

class BiryaniRestaurant extends Restaurant {
  biryaniType: string;

  constructor(restaurantName: string, biryaniType: string) {
    super(restaurantName);
    this.biryaniType = biryaniType;
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName}: cooking ${this.biryaniType} biryani on dum.`);
  }
}

class BurgerRestaurant extends Restaurant {
  burgerType: string;

  constructor(restaurantName: string, burgerType: string) {
    super(restaurantName);
    this.burgerType = burgerType;
  }

  override prepareFood(): void {
    console.log(`${this.restaurantName}: grilling a ${this.burgerType} burger.`);
  }
}

class FoodCustomer {
  customerId: number;
  name: string;

  constructor(customerId: number, name: string) {
    this.customerId = customerId;
    this.name = name;
  }

  placeOrder(restaurant: Restaurant): void {
    console.log(`${this.name} (ID: ${this.customerId}) placed an order at ${restaurant.restaurantName}.`);
    restaurant.prepareFood(); // runtime polymorphism
  }
}

// ---------- Demo ----------
console.log("===== Runtime Polymorphism (Method Overriding) =====");

console.log("\n--- 1. Online Payment Application ---");
const customer1 = new PaymentCustomer(101, "Abhijith");

// Parent-type variables holding child objects
const p1: Payment = new UPI(500, "abhijith@upi");
const p2: Payment = new CreditCard(2500, 4111111111111234);
const p3: Payment = new NetBanking(10000, "SBI");

customer1.makePayment(p1);
customer1.makePayment(p2);
customer1.makePayment(p3);

console.log("\nLooping over an array of Payment references:");
const payments: Payment[] = [p1, p2, p3];
payments.forEach((p) => p.pay());

console.log("\n--- 2. Food Delivery Application (Swiggy / Zomato) ---");
const customer2 = new FoodCustomer(202, "Sneha");

const r1: Restaurant = new PizzaRestaurant("Pizza Hub", "Margherita");
const r2: Restaurant = new BiryaniRestaurant("Biryani House", "Hyderabadi Chicken");
const r3: Restaurant = new BurgerRestaurant("Burger Point", "Veg Cheese");

customer2.placeOrder(r1);
customer2.placeOrder(r2);
customer2.placeOrder(r3);

export {};
