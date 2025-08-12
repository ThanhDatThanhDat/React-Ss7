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
        this.isLogin = false;
        this.role = role;
    }

    public login(): void {
        console.log(`${this.userName} đang cố gắng đăng nhập...`);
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
        if (this.status === "active") {
        this.isLogin = true;
        console.log("Đăng nhập thành công.");
        } else if (this.status === "banned") {
        console.log("Tài khoản đã bị khóa.");
        }
    }
}

const activeUser = new userAcc("001", "user1", "pass123", "user", "active");
const bannedUser = new userAcc("002", "user2", "pass456", "user", "banned");

console.log("== Active user ==");
activeUser.login();    
activeUser.logout();   

console.log("\n== Banned user ==");
bannedUser.login();    
bannedUser.logout();    