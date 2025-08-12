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
var Vehicle = /** @class */ (function () {
    function Vehicle(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    Vehicle.prototype.speedUp = function () {
        this.speed += 5;
        console.log("".concat(this.name, " \u0111ang t\u0103ng t\u1ED1c."));
    };
    Vehicle.prototype.slowDown = function () {
        this.speed = Math.max(0, this.speed - 5);
        console.log("".concat(this.name, " \u0111ang ch\u1EADm l\u1EA1i."));
    };
    Vehicle.prototype.showSpeed = function () {
        console.log("".concat(this.name, " t\u1ED1c \u0111\u1ED9 hi\u1EC7n t\u1EA1i: ").concat(this.speed, " km/h"));
    };
    return Vehicle;
}());
var Bicycle = /** @class */ (function (_super) {
    __extends(Bicycle, _super);
    function Bicycle(name, speed, id, gear) {
        var _this = _super.call(this, name, speed, id) || this;
        _this.gear = gear;
        return _this;
    }
    Bicycle.prototype.showInfo = function () {
        console.log("=== Thông tim xe ===");
        console.log("Name: ".concat(this.name));
        console.log("Speed: ".concat(this.speed, " km/h"));
        console.log("ID: ".concat(this.id));
        console.log("Gear: ".concat(this.gear));
    };
    return Bicycle;
}(Vehicle));
var bike = new Bicycle("Mountain Bike", 10, "B123", 6);
bike.speedUp();
bike.speedUp();
bike.slowDown();
bike.showSpeed();
bike.showInfo();
