    class Student {
  constructor(
    public id: number,
    public age: number,
    public email: string
  ) {}
}

const students: Student[] = [
  new Student(1, 10, "student1@gmail.com"),
  new Student(2, 17, "student2@gmail.com"),
  new Student(3, 19, "student3@gmail.com")
];

students.forEach(student => {
  console.log(`ID: ${student.id}, Age: ${student.age}, Email: ${student.email}`);
});