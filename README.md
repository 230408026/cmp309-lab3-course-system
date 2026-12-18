# Lab 3 — University Course Management System (Taylan)

**Student:** Taylan Emre Timur (230408026@st.biruni.edu.tr)

## Running

```bash
npm start
# or: node main.js
```

## Files

- `models.js` — `Student` stores `id` with `Object.defineProperty` (`writable: false`,
  `configurable: false`). `courses` is copied in the constructor, `addCourse` builds a new array
  with `concat`, and `getAverage` uses a `for...of` loop.
- `database.js` — `fetchStudents(callback)` waits two seconds with `setTimeout` and calls the
  callback with cloned records so external code cannot modify the source data.
- `analytics.js` — `calculateClassAverage` loops over students and accumulates matching course
  grades; `findTopStudent` uses `.reduce()` with a named reducer; `filterStudents` accepts a
  predicate callback and collects matches into a new array.
- `main.js` — prints the loading message, converts records to `Student` instances, attempts
  `students[0].id = 999` inside `try/catch`, and prints the analytics report.

## Output

```
Fetching data from database...
Data received!

Testing Immutability:
Original ID: 1
Attempting to change ID to 999...
Final ID: 1 (Success: ID did not change)
(Strict mode rejected the write with a TypeError.)

--- Analytics Report ---
Class Average for Course 101: 73.33
Top Student: Ali (Average: 87.5)
Students in Course 102: Ali, Zeynep, Ahmet
```

Ali has the highest average in the given data (87.5 vs Zeynep's 82.5); the assignment sheet's
sample output listed Zeynep, but the implementation follows the rule in the specification.

## Challenges

1. **Read-only id under ES modules.** Strict mode throws a `TypeError` on assignment to `id`, so
   the check is wrapped in `try/catch` and prints the final id afterward.
2. **Callback style.** The database uses a callback instead of a Promise, so all instance creation
   and reporting happen inside the `fetchStudents` callback.
3. **Generic filtering.** `filterStudents` had to accept any condition without hard-coding course
   102 into `analytics.js`; the predicate lives in `main.js`.
4. **Immutable course list.** `addCourse` replaces the array instead of pushing into the old one.
