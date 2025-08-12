abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public displayInfo(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    public id: string;

    constructor(name: string, id: string) {
        super(name);
        this.id = id;
    }

    public override displayInfo(): void {
        console.log("=== Student ===");
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
    }
}

class Teacher extends Person {
    public subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    public override displayInfo(): void {
        console.log("=== Teacher ===");
        console.log(`Name: ${this.name}`);
        console.log(`Subject: ${this.subject}`);
    }
}

const student: Person = new Student("Đạt", "Sv28");
const teacher: Person = new Teacher("Thầy Bình", "React");

student.displayInfo();   
teacher.displayInfo();   