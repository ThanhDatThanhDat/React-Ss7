var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Account = /** @class */ (function () {
    function Account(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.role = role;
        this.isLogin = false;
    }
    Account.prototype.login = function () {
        console.log("".concat(this.userName, " \u0111ang \u0111\u0103ng nh\u1EADp..."));
        this.isLogin = true;
        console.log("Đăng nhập thành công.");
    };
    Account.prototype.logout = function () {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công.");
        }
    };
    return Account;
}());
var userAcc = /** @class */ (function (_super) {
    __extends(userAcc, _super);
    function userAcc(id, userName, password, role, status) {
        var _this = _super.call(this, id, userName, password, role) || this;
        _this.status = status;
        return _this;
    }
    userAcc.prototype.login = function () {
        if (this.status === "banned") {
            console.log("T\u00E0i kho\u1EA3n ".concat(this.userName, " \u0111\u00E3 b\u1ECB kh\u00F3a."));
        }
        else {
            this.isLogin = true;
            console.log("\u0110\u0103ng nh\u1EADp th\u00E0nh c\u00F4ng (user: ".concat(this.userName, ")."));
        }
    };
    return userAcc;
}(Account));
var adminAcc = /** @class */ (function (_super) {
    __extends(adminAcc, _super);
    function adminAcc(id, userName, password) {
        return _super.call(this, id, userName, password, "admin") || this;
    }
    adminAcc.prototype.banUser = function (user) {
        if (user.status !== "banned") {
            user.status = "banned";
            console.log("T\u00E0i kho\u1EA3n ".concat(user.userName, " \u0111\u00E3 b\u1ECB kh\u00F3a b\u1EDFi admin."));
        }
        else {
            console.log("T\u00E0i kho\u1EA3n ".concat(user.userName, " \u0111\u00E3 b\u1ECB kh\u00F3a t\u1EEB tr\u01B0\u1EDBc."));
        }
    };
    return adminAcc;
}(Account));
var user1 = new userAcc("u001", "nghia", "123456", "user", "active");
var admin1 = new adminAcc("a001", "admin01", "adminpass");
console.log("\n== Trước khi bị khóa ==");
user1.login();
console.log("\n== Admin thực hiện khóa ==");
admin1.banUser(user1);
console.log("\n== Sau khi bị khóa ==");
user1.login();
