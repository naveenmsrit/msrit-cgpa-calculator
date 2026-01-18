// Convert marks out of 100 to MSRIT grade points
function marksToGradePoint(marks) {
  if (marks >= 90) return 10;
  if (marks >= 80) return 9;
  if (marks >= 70) return 8;
  if (marks >= 60) return 7;
  if (marks >= 50) return 6;
  if (marks >= 45) return 5;
  if (marks >= 40) return 4;
  return 0;
}

// Calculate CGPA using credits
function calculateCGPA(subjects) {
  let totalCredits = 0;
  let totalGradePoints = 0;

  subjects.forEach(subject => {
    const marks = Number(subject.marks);
    const credits = Number(subject.credits);

    const gradePoint = marksToGradePoint(marks);

    totalCredits += credits;
    totalGradePoints += gradePoint * credits;
  });

  const cgpa =
    totalCredits === 0
      ? 0
      : totalGradePoints / totalCredits;

  const percentage = (cgpa - 0.75) * 10;

  return {
    cgpa: cgpa.toFixed(2),
    percentage: percentage.toFixed(2),
    totalCredits
  };
}

module.exports = { calculateCGPA };
