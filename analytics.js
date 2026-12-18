export function calculateClassAverage(students, courseId) {
  let count = 0;
  let total = 0;

  for (const student of students) {
    const matchingCourse = student.courses.find((course) => course.courseId === courseId);
    if (matchingCourse) {
      total += matchingCourse.grade;
      count += 1;
    }
  }

  return count === 0 ? 0 : total / count;
}

export function findTopStudent(students) {
  if (students.length === 0) return null;

  return students.reduce(function pickBetter(bestSoFar, candidate) {
    return candidate.getAverage() > bestSoFar.getAverage() ? candidate : bestSoFar;
  });
}

export function filterStudents(students, criteriaFn) {
  const selected = [];
  students.forEach((student) => {
    if (criteriaFn(student)) {
      selected.push(student);
    }
  });
  return selected;
}
