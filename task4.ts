// Абстрактный класс Account
abstract class Account {
    balance: number = 0;

    abstract deposit(amount: number): void;
    abstract withdraw(amount: number): void;
}

// Класс SavingsAccount
class SavingsAccount extends Account {
    interestRate: number;

    constructor(interestRate: number) {
        super();
        this.interestRate = interestRate;
    }

    deposit(amount: number): void {
        this.balance += amount;
        this.balance += this.balance * this.interestRate; // начисление процентов
        console.log(`Deposited: ${amount}, Balance after interest: ${this.balance}`);
    }

    withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log(`Withdrew: ${amount}, Balance: ${this.balance}`);
        } else {
            console.log("Insufficient funds");
        }
    }
}

// Класс CheckingAccount
class CheckingAccount extends Account {
    fee: number = 1; // комиссия за снятие

    deposit(amount: number): void {
        this.balance += amount;
        console.log(`Deposited: ${amount}, Balance: ${this.balance}`);
    }

    withdraw(amount: number): void {
        const total = amount + this.fee;
        if (total <= this.balance) {
            this.balance -= total;
            console.log(`Withdrew: ${amount} + fee ${this.fee}, Balance: ${this.balance}`);
        } else {
            console.log("Insufficient funds");
        }
    }
}

// Тест
const savings = new SavingsAccount(0.05);
const checking = new CheckingAccount();

savings.deposit(1000);  // 1050
savings.withdraw(200);  // 850

checking.deposit(500);
checking.withdraw(100); // 100 + 1 fee

