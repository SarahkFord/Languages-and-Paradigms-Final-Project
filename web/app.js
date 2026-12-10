const students = [
  {
    id: "s001",
    name: "Alice",
    courses: ["CS101", "CS102", "MATH101", "MATH201"],
    grades: [95, 85, 90, 80],
  },
  {
    id: "s002",
    name: "Bob",
    courses: ["CS101", "MATH101", "CS102"],
    grades: [75, 65, 55],
  },
  {
    id: "s003",
    name: "Charlie",
    courses: ["CS101", "CS102", "CS201", "MATH101", "MATH201"],
    grades: [88, 92, 85, 78, 90],
  },
  {
    id: "s004",
    name: "Diana",
    courses: ["CS101", "MATH101"],
    grades: [50, 70],
  },
];
const prerequisites = {
  CS101: [],
  CS102: ["CS101"],
  CS201: ["CS101"],
  CS202: ["CS102"],
  CS301: ["CS102", "CS201"],
  CS302: ["CS102", "MATH201"],
  CS303: ["CS302", "MATH201"],
  MATH101: [],
  MATH201: ["MATH101"],
  WEB101: [],
};
function getStudent(id) {
  for (let student of students) {
    if (student.id === id) {
      return student;
    }
  }
  return null;
}

function calculateAverage(grades) {
  let sum = 0;
  if (grades.length === 0) {
    return 0;
  } else {
    for (let grade of grades) {
      if (grade < 0 || grade > 100) {
        throw new Error("Invalid grade: " + grade);
      } else {
        sum += grade;
      }
    }
  }
  return sum / grades.length;
}
function gradePoints(grade) {
  if (grade >= 90) {
    return 4.0;
  } else if (grade >= 80) {
    return 3.0;
  } else if (grade >= 70) {
    return 2.0;
  } else if (grade >= 60) {
    return 1.0;
  } else {
    return 0.0;
  }
}
function calculateGPA(grades) {
  let points = 0;
  for (let grade of grades) {
    points += gradePoints(grade);
  }
  return points / grades.length;
}
function showInformation() {
  const studentID = document.querySelector("#studentSelection").value;
  const student = getStudent(studentID);
  const information = document.querySelector("#studentInformation");

  if (!student) {
    information.textContent = "Student not found.";
    return;
  }
  information.textContent = " ";
  const name = document.createElement("p");
  name.textContent = "Name: " + student.name;
  information.appendChild(name);

  const courses = document.createElement("p");
  courses.textContent = "Courses: " + student.courses.join(", ");
  information.appendChild(courses);

  const grades = document.createElement("p");
  grades.textContent = "Grades: " + student.grades.join(", ");
  information.appendChild(grades);

  const averageGrade = calculateAverage(student.grades);
  const average = document.createElement("p");
  average.textContent = "Average Grade: " + averageGrade.toFixed(2);
  information.appendChild(average);

  const gpa = calculateGPA(student.grades);
  const gpaText = document.createElement("p");
  gpaText.textContent = "GPA: " + gpa.toFixed(2);
  information.appendChild(gpaText);

   const failedCourses = [];
  for (let course of student.courses) {
    if (!hasPassed(student, course)) {
      failedCourses.push(course);
    }
  }
  const failed = document.createElement("p");
  if (failedCourses.length > 0) {
    failed.textContent = "Failed Courses: " + failedCourses.join(", ");
  } else {
    failed.textContent = "Failed Courses: None";
  }
  information.appendChild(failed);
}

function hasPassed(student, course) {
  const index = student.courses.indexOf(course);
  if (index === -1) {
    return false;
  }
  const grade = student.grades[index];
  return grade >= 60;
}
function checkEligibility(student, course) {
  if (hasPassed(student, course)) {
    return false;
  }
  const prereq = prerequisites[course];
  for (let pre of prereq) {
    if (!hasPassed(student, pre)) {
      return false;
    }
  }
  return true;
}
function showEligibility(eligible, course, student) {
  const result = document.querySelector("#eligibilityResult");
  const output = document.createElement("p");

  if (eligible) {
    output.textContent =
      "This student is eligible to enroll in " + course + ".";
    output.className = "success";
  } else {
    output.textContent =
      "This student is NOT eligible to enroll in " + course + ".";
    const prereq = prerequisites[course];
    const missingPrereqs = [];
    for (let pre of prereq) {
      if (!hasPassed(student, pre)) {
        missingPrereqs.push(pre);
      }
    }
    if (missingPrereqs.length > 0) {
      const missingLine = document.createElement("p");
      missingLine.textContent =
        "Missing prerequisites: " + missingPrereqs.join(", ");
      output.appendChild(missingLine);
    }
    output.className = "error";
  }
  result.textContent = " ";
  result.appendChild(output);
}

document
  .querySelector("#showStudentInfo")
  .addEventListener("click", function (event) {
    event.preventDefault();
    showInformation();
  });

document
  .querySelector("#checkEligibility")
  .addEventListener("click", function (event) {
    const studentID = document.querySelector("#studentSelection").value;
    const course = document.querySelector("#courseOptions").value;
    const student = getStudent(studentID);
    if (!student) {
      alert("Student not found.");
      return;
    }
    event.preventDefault();
    const eligible = checkEligibility(student, course);
    showEligibility(eligible, course, student);
  });