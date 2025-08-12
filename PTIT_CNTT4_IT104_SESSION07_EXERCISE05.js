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
        this.isLogin = false;
        this.role = role;
    }
    Account.prototype.login = function () {
        console.log("".concat(this.userName, " \u0111ang c\u1ED1 g\u1EAFng \u0111\u0103ng nh\u1EADp..."));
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
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công.");
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa.");
        }
    };
    return userAcc;
}(Account));
var activeUser = new userAcc("001", "user1", "pass123", "user", "active");
var bannedUser = new userAcc("002", "user2", "pass456", "user", "banned");
console.log("== Active user ==");
activeUser.login();
activeUser.logout();
console.log("\n== Banned user ==");
bannedUser.login();
bannedUser.logout();
