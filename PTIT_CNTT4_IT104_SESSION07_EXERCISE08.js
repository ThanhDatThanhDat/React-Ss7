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
    function Account(accountNumber) {
        this.accountNumber = accountNumber;
        this.balance = 0;
        this.history = [];
        this.status = "active";
    }
    Account.prototype.deposit = function (amount) {
        if (amount <= 0) {
            console.log("Số tiền nạp phải lớn hơn 0.");
            return;
        }
        this.balance += amount;
        this.history.push("+".concat(amount, " (N\u1EA1p ti\u1EC1n)"));
        console.log("\u0110\u00E3 n\u1EA1p ".concat(amount, ". S\u1ED1 d\u01B0 m\u1EDBi: ").concat(this.balance));
    };
    Account.prototype.withdraw = function (amount) {
        this.balance -= amount;
        this.history.push("-".concat(amount, " (R\u00FAt ti\u1EC1n)"));
        console.log("\u0110\u00E3 r\u00FAt ".concat(amount, ". S\u1ED1 d\u01B0 m\u1EDBi: ").concat(this.balance));
    };
    Account.prototype.showHistory = function () {
        console.log("== L\u1ECBch s\u1EED giao d\u1ECBch c\u1EE7a t\u00E0i kho\u1EA3n ".concat(this.accountNumber, " =="));
        if (this.history.length === 0) {
            console.log("Không có giao dịch nào.");
        }
        else {
            this.history.forEach(function (record, index) {
                console.log("".concat(index + 1, ". ").concat(record));
            });
        }
    };
    return Account;
}());
var CheckingAccount = /** @class */ (function (_super) {
    __extends(CheckingAccount, _super);
    function CheckingAccount(accountNumber, overdraftLimit) {
        var _this = _super.call(this, accountNumber) || this;
        _this.overdraftLimit = overdraftLimit;
        return _this;
    }
    CheckingAccount.prototype.withdraw = function (amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0.");
            return;
        }
        var available = this.balance + this.overdraftLimit;
        if (amount > available) {
            console.log("Kh\u00F4ng th\u1EC3 r\u00FAt ".concat(amount, ". H\u1EA1n m\u1EE9c cho ph\u00E9p: ").concat(available));
            return;
        }
        this.balance -= amount;
        this.history.push("-".concat(amount, " (R\u00FAt ti\u1EC1n t\u1EEB CheckingAccount - c\u00F3 overdraft)"));
        console.log("\u0110\u00E3 r\u00FAt ".concat(amount, ". S\u1ED1 d\u01B0 m\u1EDBi: ").concat(this.balance));
    };
    return CheckingAccount;
}(Account));
var checking = new CheckingAccount("CA123456", 500);
checking.deposit(1000);
checking.withdraw(300);
checking.withdraw(1100);
checking.withdraw(200);
checking.deposit(600);
checking.showHistory();
