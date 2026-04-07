// Object
const student = {
    name : "student1",
    marks : 92.26,
    getMarks : function (){
        return this.marks;
    }
};

console.log("Student name is", student.name);
console.log("Student got", student["marks"], "marks");
console.log(student.getMarks);
console.log(student.getMarks());

// Prototype

const employee = {
    calcTax(){
        console.log("10% tax is applicable");
    }
};

const emp1 = {
    salary : 100000
};

const emp2 = {
    salary : 150000
};

emp1.__proto__ = employee;
emp2.__proto__ = employee;