class Account {
    public id: string;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: string, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.role = role;
        this.isLogin = false;
    }

    public login(): void {
        console.log(`${this.userName} đang đăng nhập...`);
        this.isLogin = true;
        console.log("Đăng nhập thành công.");
    }

    public logout(): void {
        if (this.isLogin) {
        this.isLogin = false;
        console.log("Đăng xuất thành công.");
        }
    }
}

class userAcc extends Account {
    public status: "active" | "banned";

    constructor(id: string, userName: string, password: string, role: string, status: "active" | "banned") {
        super(id, userName, password, role);
        this.status = status;
    }

    public override login(): void {
        if (this.status === "banned") {
        console.log(`Tài khoản ${this.userName} đã bị khóa.`);
        } else {
        this.isLogin = true;
        console.log(`Đăng nhập thành công (user: ${this.userName}).`);
        }
    }
}

class adminAcc extends Account {
    constructor(id: string, userName: string, password: string) {
        super(id, userName, password, "admin");
    }
    public banUser(user: userAcc): void {
        if (user.status !== "banned") {
        user.status = "banned";
        console.log(`Tài khoản ${user.userName} đã bị khóa bởi admin.`);
        } else {
        console.log(`Tài khoản ${user.userName} đã bị khóa từ trước.`);
        }
    }
}

const user1 = new userAcc("u001", "nghia", "123456", "user", "active");
const admin1 = new adminAcc("a001", "admin01", "adminpass");

console.log("\n== Trước khi bị khóa ==");
user1.login();  
console.log("\n== Admin thực hiện khóa ==");
admin1.banUser(user1);  
console.log("\n== Sau khi bị khóa ==");
user1.login(); 