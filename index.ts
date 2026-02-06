type Student = {
  id: number;
  name: string;
  age: number;
  grades: number[];
  hobby?: string;
};

const students: Student[] = [
  { id: 1, name: "Асема", age: 17, grades: [85, 90, 88] },
  { id: 2, name: "Айдана", age: 17, grades: [92, 95, 91] },
  { id: 3, name: "Букмурат", age: 17, grades: [78, 80, 75] },
  { id: 4, name: "Искандер", age: 16, grades: [88, 86, 90] },
  { id: 5, name: "Артур", age: 17, grades: [70, 72, 85] }
];

function addStudent(student: Student): void {
  for (let s of students) {
    if (s.id === student.id) {
      console.log("Студент с таким id уже существует");
      return;
    }
  }
  students.push(student);
}

function findTopStudent(list: Student[]): Student {
  let topStudent = list[0];

  for (let student of list) {
    if (student.grades.length > topStudent.grades.length) {
      topStudent = student;
    }
  }

  return topStudent;
}

function updateStudentHobby(id: number, hobby: string): void {
  for (let student of students) {
    if (student.id === id) {
      student.hobby = hobby;
      return;
    }
  }
  console.log("Студент не найден");
}

addStudent({
  id: 6,
  name: "Данияр",
  age: 17,
  grades: [95, 94, 96]
});

const topStudent = findTopStudent(students);
console.log(topStudent);

updateStudentHobby(2, "Рисовать");
updateStudentHobby(10, "Читать");

console.log(students);
