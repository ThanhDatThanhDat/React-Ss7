class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: string;

    constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    public speedUp(): void {
        this.speed += 5;
        console.log(`${this.name} đang tăng tốc.`);
    }

    public slowDown(): void {
        this.speed = Math.max(0, this.speed - 5); 
        console.log(`${this.name} đang chậm lại.`);
    }

    public showSpeed(): void {
        console.log(`${this.name} tốc độ hiện tại: ${this.speed} km/h`);
    }
}

class Bicycle extends Vehicle {
    private gear: number;

    constructor(name: string, speed: number, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }

    public showInfo(): void {
        console.log("=== Thông tim xe ===");
        console.log(`Name: ${this.name}`);
        console.log(`Speed: ${this.speed} km/h`);
        console.log(`ID: ${this.id}`);
        console.log(`Gear: ${this.gear}`);
    }
}

const bike = new Bicycle("Mountain Bike", 10, "B123", 6);

bike.speedUp();     
bike.speedUp();     
bike.slowDown();     
bike.showSpeed();    

bike.showInfo();