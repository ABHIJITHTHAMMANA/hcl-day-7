"use strict";
/**
 * MULTILEVEL INHERITANCE
 * Diagram 1: Person -> Student -> GraduateStudent
 */
Object.defineProperty(exports, "__esModule", { value: true });
// Level 1 – base class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayPerson() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
// Level 2 – Student extends Person
class Student extends Person {
    constructor(name, age, rollNo, course) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    attendClass() {
        console.log(`${this.name} (Roll No: ${this.rollNo}) is attending the ${this.course} class.`);
    }
}
// Level 3 – GraduateStudent extends Student
class GraduateStudent extends Student {
    constructor(name, age, rollNo, course, researchTopic) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }
    submitThesis() {
        console.log(`${this.name} submitted a thesis on "${this.researchTopic}".`);
    }
    publishPaper() {
        console.log(`${this.name} published a research paper on "${this.researchTopic}".`);
    }
}
// ---------- Demo ----------
console.log("===== Multilevel Inheritance: Person -> Student -> GraduateStudent =====");
const grad = new GraduateStudent("Abhijith", 21, 101, "M.Tech AI", "Deep Learning in Healthcare");
console.log("\n-- Methods inherited from Person --");
grad.displayPerson();
console.log("\n-- Methods inherited from Student --");
grad.attendClass();
console.log("\n-- Methods of GraduateStudent --");
grad.submitThesis();
grad.publishPaper();
console.log("\n-- Type checks --");
console.log("grad instanceof GraduateStudent:", grad instanceof GraduateStudent);
console.log("grad instanceof Student:", grad instanceof Student);
console.log("grad instanceof Person:", grad instanceof Person);
