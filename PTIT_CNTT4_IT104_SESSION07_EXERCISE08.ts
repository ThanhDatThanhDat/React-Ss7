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
        this.history.push(`+${amount} (Nạp tiền)`);
        console.log(`Đã nạp ${amount}. Số dư mới: ${this.balance}`);
    }

    public withdraw(amount: number): void {
        this.balance -= amount;
        this.history.push(`-${amount} (Rút tiền)`);
        console.log(`Đã rút ${amount}. Số dư mới: ${this.balance}`);
    }

    public showHistory(): void {
        console.log(`== Lịch sử giao dịch của tài khoản ${this.accountNumber} ==`);
        if (this.history.length === 0) {
        console.log("Không có giao dịch nào.");
        } else {
        this.history.forEach((record, index) => {
            console.log(`${index + 1}. ${record}`);
        });
        }
    }
}

class CheckingAccount extends Account {
    public overdraftLimit: number;

    constructor(accountNumber: string, overdraftLimit: number) {
        super(accountNumber);
        this.overdraftLimit = overdraftLimit;
    }

    public override withdraw(amount: number): void {
        if (amount <= 0) {
        console.log("Số tiền rút phải lớn hơn 0.");
        return;
        }

        const available = this.balance + this.overdraftLimit;

        if (amount > available) {
        console.log(`Không thể rút ${amount}. Hạn mức cho phép: ${available}`);
        return;
        }

        this.balance -= amount;
        this.history.push(`-${amount} (Rút tiền từ CheckingAccount - có overdraft)`);
        console.log(`Đã rút ${amount}. Số dư mới: ${this.balance}`);
    }
}

const checking = new CheckingAccount("CA123456", 500);

checking.deposit(1000);    
checking.withdraw(300);    
checking.withdraw(1100);  
checking.withdraw(200);    
checking.deposit(600);    
checking.showHistory();     