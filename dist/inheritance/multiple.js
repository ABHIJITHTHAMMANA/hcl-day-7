"use strict";
/**
 * MULTIPLE INHERITANCE
 * TypeScript classes cannot extend more than one class,
 * so multiple inheritance is done with interfaces (implements A, B).
 *
 * Diagram 1: SmartPhone implements Camera, MusicPlayer
 * Diagram 2: Payment implements Printable, Refundable
 */
Object.defineProperty(exports, "__esModule", { value: true });
class SmartPhone {
    constructor(brand) {
        this.brand = brand;
    }
    makeCall() {
        console.log(`${this.brand}: Making a call...`);
    }
    // from Camera
    takePhoto() {
        console.log(`${this.brand}: Photo captured.`);
    }
    recordVideo() {
        console.log(`${this.brand}: Recording video...`);
    }
    // from MusicPlayer
    playMusic() {
        console.log(`${this.brand}: Playing music.`);
    }
    stopMusic() {
        console.log(`${this.brand}: Music stopped.`);
    }
}
class Payment {
    constructor(amount, transactionId) {
        this.amount = amount;
        this.transactionId = transactionId;
    }
    makePayment() {
        console.log(`Payment of Rs.${this.amount} completed. Transaction ID: ${this.transactionId}`);
    }
    // from Printable
    printReceipt() {
        console.log(`Receipt -> Transaction: ${this.transactionId}, Amount: Rs.${this.amount}`);
    }
    // from Refundable
    processRefund() {
        console.log(`Refund of Rs.${this.amount} initiated for transaction ${this.transactionId}`);
    }
}
// ---------- Demo ----------
console.log("===== Multiple Inheritance (using interfaces) =====");
console.log("\n--- Diagram 1: SmartPhone implements Camera, MusicPlayer ---");
const phone = new SmartPhone("Samsung Galaxy");
phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();
// A SmartPhone object can be used through either interface
const cam = phone;
const player = phone;
console.log("\nUsing the object through its interfaces:");
cam.takePhoto();
player.playMusic();
console.log("\n--- Diagram 2: Payment implements Printable, Refundable ---");
const payment = new Payment(2500, "TXN90817");
payment.makePayment();
payment.printReceipt();
payment.processRefund();
