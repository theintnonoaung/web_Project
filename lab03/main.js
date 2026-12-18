const students = [
{ id: 1, name: "Alice", scores: [80, 75, 90] },
{ id: 2, name: "Bob", scores: [60, 55, 70] },
{ id: 3, name: "Charlie", scores: [95, 90, 92] },
{ id: 4, name: "David", scores: [45, 50, 40] },
];

for(const student of students){
    console.log(`${student.name}: ${student.scores}`);
}
function calculateAverage(scores) {
    let sum = 0;
    let count =0;
    for(const score of scores){
        sum+=score;
        count++;
    }
    return sum/count;
    
}
console.log();
for(const student of students){
   console.log(`${student.name}: ${calculateAverage(student.scores).toFixed(2)}`);
}
function getGrade(grade) {
    if(grade >= 80){
        return 'A';
    }else if(grade < 80 && grade >= 70){
        return 'B'
    }else if(grade < 70 && grade >= 60){
        return 'C'
    }else if(grade < 60 && grade >= 50){
        return 'D'
    }else{
        return 'F'
    }
}
console.log();
for(const student of students){
    const avg = calculateAverage(student.scores).toFixed(2);
    console.log(`${student.name}: Average = ${avg}, Grade: ${getGrade(avg)}`);
}
const passedStudents = students.filter((student)=> {
    return calculateAverage(student.scores) >= 50;
})
console.log();
for (const student of passedStudents) {
 console.log(student.name);
}

console.log();
const searchName = "Bo";
let foundStudent = null;

for(const student of students){
    if(student.name === searchName){
        foundStudent = student;
        break;
    }
}
if(foundStudent == null){
    console.log("Student not found");
}else{
    console.log(`Name: ${foundStudent.name}` );
    console.log(`Average: ${calculateAverage(foundStudent.scores).toFixed(2)}`);
    console.log(`Grade: ${getGrade(calculateAverage(foundStudent.scores))}`);
}
console.log();
const newStudent = {
id: 5,
name: "Emma",
scores: [70, 80, 75]
};

const updatedStudents = [ ...students, newStudent ];
console.log(students);
console.log(updatedStudents);

console.log();
const student = students[0];
const { name, ...studentInfo } = student;

console.log(name);
console.log(studentInfo);
console.log();
const [firstScore, ...remainingScores] = student.scores;

console.log(firstScore);
console.log(remainingScores);
console.log();


const printStudent = (student) => {
 console.log(student.name);
};
function processStudents(studentList, action) {
 for (const student of studentList) {
 action(student);
 }
}
processStudents(students, printStudent);
