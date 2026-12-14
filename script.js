// Get the form and the table from the page
const enrollmentForm = document.getElementById("enrollmentForm");
const resultTable = document.getElementById("resultTable");

// Run this when the Submit button is clicked
enrollmentForm.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    // Get the values from the form
    const studentId = document.getElementById("studentId").value.trim();
    const fullName = document.getElementById("fullName").value.trim();
    const course = document.getElementById("course").value.trim();
    const yearLevel = document.getElementById("yearLevel").value;
    const subjectName = document.getElementById("subjectName").value.trim();
    const enrollmentStatus = document.getElementById("enrollmentStatus").value;

    // Check if all fields are filled
    if (!studentId || !fullName || !course || !yearLevel || !subjectName || !enrollmentStatus) {
        alert("Please fill in all fields.");
        return;
    }

    // Show the values in the table
    document.getElementById("showStudentId").textContent = studentId;
    document.getElementById("showFullName").textContent = fullName;
    document.getElementById("showCourse").textContent = course;
    document.getElementById("showYearLevel").textContent = yearLevel;
    document.getElementById("showSubjectName").textContent = subjectName;
    document.getElementById("showEnrollmentStatus").textContent = enrollmentStatus;

    // Make the table visible
    resultTable.hidden = false;
});