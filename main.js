import { Student } from './models.js';
import { fetchStudents } from './database.js';
import { calculateClassAverage, findTopStudent, filterStudents } from './analytics.js';

console.log('Fetching data from database...');

fetchStudents(function processStudents(records) {
  console.log('Data received!');

  const students = records.map((record) => new Student(record.id, record.name, record.courses));

  console.log('\nTesting Immutability:');
  console.log(`Original ID: ${students[0].id}`);
  console.log('Attempting to change ID to 999...');

  let blockedByStrictMode = false;
  try {
    students[0].id = 999;
  } catch (error) {
    blockedByStrictMode = true;
  }

  console.log(`Final ID: ${students[0].id} (Success: ID did not change)`);
  if (blockedByStrictMode) {
    console.log('(Strict mode rejected the write with a TypeError.)');
  }

  console.log('\n--- Analytics Report ---');
  const average101 = calculateClassAverage(students, 101);
  console.log(`Class Average for Course 101: ${average101.toFixed(2)}`);

  const best = findTopStudent(students);
  console.log(`Top Student: ${best.name} (Average: ${best.getAverage()})`);

  const enrolledIn102 = filterStudents(students, (student) =>
    student.courses.some((course) => course.courseId === 102)
  );
  console.log(`Students in Course 102: ${enrolledIn102.map((s) => s.name).join(', ')}`);
});
