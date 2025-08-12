class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: "active" | "frozen";

    constructor(accountNumber: string) {
        this.accountNumber = accountNumber;
        this.balance = 0;
        this.history = [];
        this.status = "active";
    }

    public deposit(amount: number): void {
        if (amount <= 0) {
        console.log("Số tiền nạp phải lớn hơn 0.");
        return;
        }

        this.balance += amount;
        const record = `+${amount} (Nạp tiền)`;
        this.history.push(record);
        console.log(`Đã nạp ${amount}. Số dư mới: ${this.balance}`);
    }

    public withdraw(amount: number): void {
        if (amount <= 0) {
        console.log("Số tiền rút phải lớn hơn 0.");
        return;
        }

        this.balance -= amount;
        const record = `-${amount} (Rút tiền)`;
        this.history.push(record);
        console.log(`Đã rút ${amount}. Số dư mới: ${this.balance}`);
    }

    public showHistory(): void {
        console.log(`== Lịch sử giao dịch tài khoản ${this.accountNumber} ==`);
        if (this.history.length === 0) {
        console.log("Không có giao dịch nào.");
        } else {
        this.history.forEach((record, index) => {
            console.log(`${index + 1}. ${record}`);
        });
        }
    }
}

class SavingAccount extends Account {
    public interestRate: number;

    constructor(accountNumber: string, interestRate: number) {
        super(accountNumber);
        this.interestRate = interestRate;
    }

    public override withdraw(amount: number): void {
        if (amount <= 0) {
        console.log("Số tiền rút phải lớn hơn 0.");
        return;
        }

        if (amount > this.balance) {
        console.log(`Không đủ tiền. Số dư hiện tại: ${this.balance}`);
        return;
        }

        this.balance -= amount;
        const record = `-${amount} (Rút tiền từ tài khoản tiết kiệm)`;
        this.history.push(record);
        console.log(`Đã rút ${amount}. Số dư mới: ${this.balance}`);
    }
}

const mySaving = new SavingAccount("TK123456", 0.05);

mySaving.deposit(1000);    
mySaving.withdraw(300);     
mySaving.withdraw(800);    
mySaving.withdraw(700);     
mySaving.deposit(500);     
mySaving.withdraw(100);    

mySaving.showHistory();     