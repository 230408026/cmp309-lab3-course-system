export class Student {
  constructor(id, name, courses) {
    Object.defineProperty(this, 'id', {
      value: id,
      writable: false,
      configurable: false,
      enumerable: true,
    });

    this.name = name;
    this.courses = Array.isArray(courses)
      ? courses.map(({ courseId, grade }) => ({ courseId, grade }))
      : [];
  }

  addCourse(courseId, grade) {
    const nextCourses = this.courses.concat([{ courseId, grade }]);
    this.courses = nextCourses;
    return this;
  }

  getAverage() {
    if (this.courses.length === 0) return 0;
    let sum = 0;
    for (const course of this.courses) {
      sum += course.grade;
    }
    return sum / this.courses.length;
  }
}
