/**
 * MULTIPLE INHERITANCE
 * TypeScript classes cannot extend more than one class,
 * so multiple inheritance is done with interfaces (implements A, B).
 *
 * Diagram 1: SmartPhone implements Camera, MusicPlayer
 * Diagram 2: Payment implements Printable, Refundable
 */

// ===================== Diagram 1: SmartPhone =====================
interface Camera {
  takePhoto(): void;
  recordVideo(): void;
}

interface MusicPlayer {
  playMusic(): void;
  stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
  brand: string;

  constructor(brand: string) {
    this.brand = brand;
  }

  makeCall(): void {
    console.log(`${this.brand}: Making a call...`);
  }

  // from Camera
  takePhoto(): void {
    console.log(`${this.brand}: Photo captured.`);
  }

  recordVideo(): void {
    console.log(`${this.brand}: Recording video...`);
  }

  // from MusicPlayer
  playMusic(): void {
    console.log(`${this.brand}: Playing music.`);
  }

  stopMusic(): void {
    console.log(`${this.brand}: Music stopped.`);
  }
}

// ===================== Diagram 2: Payment =====================
interface Printable {
  printReceipt(): void;
}

interface Refundable {
  processRefund(): void;
}

class Payment implements Printable, Refundable {
  amount: number;
  transactionId: string;

  constructor(amount: number, transactionId: string) {
    this.amount = amount;
    this.transactionId = transactionId;
  }

  makePayment(): void {
    console.log(`Payment of Rs.${this.amount} completed. Transaction ID: ${this.transactionId}`);
  }

  // from Printable
  printReceipt(): void {
    console.log(`Receipt -> Transaction: ${this.transactionId}, Amount: Rs.${this.amount}`);
  }

  // from Refundable
  processRefund(): void {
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
const cam: Camera = phone;
const player: MusicPlayer = phone;
console.log("\nUsing the object through its interfaces:");
cam.takePhoto();
player.playMusic();

console.log("\n--- Diagram 2: Payment implements Printable, Refundable ---");
const payment = new Payment(2500, "TXN90817");
payment.makePayment();
payment.printReceipt();
payment.processRefund();

export {};
