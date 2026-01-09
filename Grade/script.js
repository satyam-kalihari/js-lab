function calculateGrade() {
  const subject1 = parseInt(document.getElementById("subject1").value) || 0;
  const subject2 = parseInt(document.getElementById("subject2").value) || 0;
  const subject3 = parseInt(document.getElementById("subject3").value) || 0;
  const subject4 = parseInt(document.getElementById("subject4").value) || 0;
  const subject5 = parseInt(document.getElementById("subject5").value) || 0;
  let grade;

  const totalMarks = subject1 + subject2 + subject3 + subject4 + subject5;
  const percentage = (totalMarks / 500) * 100;

  if (percentage > 90) {
    grade = "A+";
  } else if (percentage >= 80) {
    grade = "A";
  } else if (percentage >= 66) {
    grade = "B";
  } else if (percentage >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  document.getElementById("total-marks").textContent = `${totalMarks}/500`;

  document.getElementById("percentage").textContent = `${percentage.toFixed(
    2
  )}%`;

  document.getElementById("grade").textContent = grade;
}
