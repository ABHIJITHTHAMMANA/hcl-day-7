/**
 * HIERARCHICAL INHERITANCE
 * Diagram 1: BankAccount -> SavingsAccount and CurrentAccount
 * (one parent class, many child classes)
 */

class BankAccount {
  accountNumber: number;
  balance: number;

  constructor(accountNumber: number, balance: number) {
    this.accountNumber = accountNumber;
    this.balance = balance;
  }

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited ${amount}. New balance: ${this.balance}`);
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log(`Withdrawal of ${amount} failed. Insufficient balance (${this.balance}).`);
      return;
    }
    this.balance -= amount;
    console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
  }
}

// Child 1
class SavingsAccount extends BankAccount {
  interestRate: number;

  constructor(accountNumber: number, balance: number, interestRate: number) {
    super(accountNumber, balance);
    this.interestRate = interestRate;
  }

  calculateInterest(): void {
    const interest = (this.balance * this.interestRate) / 100;
    console.log(`Interest at ${this.interestRate}% on ${this.balance} = ${interest}`);
  }
}

// Child 2
class CurrentAccount extends BankAccount {
  overdraftLimit: number;

  constructor(accountNumber: number, balance: number, overdraftLimit: number) {
    super(accountNumber, balance);
    this.overdraftLimit = overdraftLimit;
  }

  checkOverdraft(): void {
    console.log(`Overdraft limit: ${this.overdraftLimit}. Available funds: ${this.balance + this.overdraftLimit}`);
  }
}

// ---------- Demo ----------
console.log("===== Hierarchical Inheritance: BankAccount -> Savings & Current =====");

const savings = new SavingsAccount(1001234567, 50000, 4.5);
const current = new CurrentAccount(2009876543, 20000, 10000);

console.log(`\n-- SavingsAccount (A/C ${savings.accountNumber}) --`);
savings.deposit(5000);
savings.withdraw(10000);
savings.calculateInterest();

console.log(`\n-- CurrentAccount (A/C ${current.accountNumber}) --`);
current.deposit(3000);
current.withdraw(30000);
current.checkOverdraft();

export {};
