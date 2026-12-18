const studentRecords = [
  { id: 1, name: 'Ali', courses: [{ courseId: 101, grade: 90 }, { courseId: 102, grade: 85 }] },
  { id: 2, name: 'Zeynep', courses: [{ courseId: 101, grade: 70 }, { courseId: 102, grade: 95 }] },
  { id: 3, name: 'Ahmet', courses: [{ courseId: 101, grade: 60 }, { courseId: 102, grade: 55 }] },
];

export function fetchStudents(callback) {
  setTimeout(function deliverRecords() {
    const cloned = studentRecords.map((student) => ({
      id: student.id,
      name: student.name,
      courses: student.courses.map((course) => ({ ...course })),
    }));
    callback(cloned);
  }, 2000);
}
