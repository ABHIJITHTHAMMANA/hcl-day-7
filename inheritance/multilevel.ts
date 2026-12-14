/**
 * MULTILEVEL INHERITANCE
 * Diagram 1: Person -> Student -> GraduateStudent
 */

// Level 1 – base class
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  displayPerson(): void {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

// Level 2 – Student extends Person
class Student extends Person {
  rollNo: number;
  course: string;

  constructor(name: string, age: number, rollNo: number, course: string) {
    super(name, age);
    this.rollNo = rollNo;
    this.course = course;
  }

  attendClass(): void {
    console.log(`${this.name} (Roll No: ${this.rollNo}) is attending the ${this.course} class.`);
  }
}

// Level 3 – GraduateStudent extends Student
class GraduateStudent extends Student {
  researchTopic: string;

  constructor(name: string, age: number, rollNo: number, course: string, researchTopic: string) {
    super(name, age, rollNo, course);
    this.researchTopic = researchTopic;
  }

  submitThesis(): void {
    console.log(`${this.name} submitted a thesis on "${this.researchTopic}".`);
  }

  publishPaper(): void {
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

export {};
