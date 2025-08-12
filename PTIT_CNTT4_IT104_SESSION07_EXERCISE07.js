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
        var record = "+".concat(amount, " (N\u1EA1p ti\u1EC1n)");
        this.history.push(record);
        console.log("\u0110\u00E3 n\u1EA1p ".concat(amount, ". S\u1ED1 d\u01B0 m\u1EDBi: ").concat(this.balance));
    };
    Account.prototype.withdraw = function (amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0.");
            return;
        }
        this.balance -= amount;
        var record = "-".concat(amount, " (R\u00FAt ti\u1EC1n)");
        this.history.push(record);
        console.log("\u0110\u00E3 r\u00FAt ".concat(amount, ". S\u1ED1 d\u01B0 m\u1EDBi: ").concat(this.balance));
    };
    Account.prototype.showHistory = function () {
        console.log("== L\u1ECBch s\u1EED giao d\u1ECBch t\u00E0i kho\u1EA3n ".concat(this.accountNumber, " =="));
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
var SavingAccount = /** @class */ (function (_super) {
    __extends(SavingAccount, _super);
    function SavingAccount(accountNumber, interestRate) {
        var _this = _super.call(this, accountNumber) || this;
        _this.interestRate = interestRate;
        return _this;
    }
    SavingAccount.prototype.withdraw = function (amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0.");
            return;
        }
        if (amount > this.balance) {
            console.log("Kh\u00F4ng \u0111\u1EE7 ti\u1EC1n. S\u1ED1 d\u01B0 hi\u1EC7n t\u1EA1i: ".concat(this.balance));
            return;
        }
        this.balance -= amount;
        var record = "-".concat(amount, " (R\u00FAt ti\u1EC1n t\u1EEB t\u00E0i kho\u1EA3n ti\u1EBFt ki\u1EC7m)");
        this.history.push(record);
        console.log("\u0110\u00E3 r\u00FAt ".concat(amount, ". S\u1ED1 d\u01B0 m\u1EDBi: ").concat(this.balance));
    };
    return SavingAccount;
}(Account));
var mySaving = new SavingAccount("TK123456", 0.05);
mySaving.deposit(1000);
mySaving.withdraw(300);
mySaving.withdraw(800);
mySaving.withdraw(700);
mySaving.deposit(500);
mySaving.withdraw(100);
mySaving.showHistory();
